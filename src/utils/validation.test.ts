import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafeImageDataUrl,
  isSafeSvgMarkup,
  MAX_BACKUP_BYTES,
  sanitizePersistedSlice,
  validateAndSanitizeBackup,
} from './validation';
import { sanitizeInvoiceFilename } from './pdf';
import type { AppSettings, BusinessDetails, Invoice } from '../types/invoice';

const BASE_BUSINESS: BusinessDetails = {
  name: 'Meridian Design Co.',
  logoDataUrl: null,
  email: 'billing@example.com',
  phone: '+91 22 0000 0000',
  address: 'Mumbai',
  state: 'Maharashtra',
  gstin: '27AABCM8492K1Z4',
  signatureDataUrl: null,
  bankDetails: '',
};

const BASE_SETTINGS: AppSettings = {
  defaultCurrency: 'INR',
  defaultGstRate: 18,
  invoicePrefix: 'INV',
  defaultPaymentTermsDays: 14,
  defaultTermsText: 'Due in 14 days.',
  defaultNotesText: 'Thank you.',
  defaultTemplateId: 'minimal-pro',
  theme: 'light',
  nextSequenceNumber: 2,
};

function toDataSvg(svg: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
}

test('isSafeSvgMarkup accepts clean vector logos and rejects active content', () => {
  assert.equal(
    isSafeSvgMarkup('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>'),
    true
  );
  assert.equal(isSafeSvgMarkup('<svg><script>alert(1)</script></svg>'), false);
  assert.equal(isSafeSvgMarkup('<svg onload="alert(1)"></svg>'), false);
  assert.equal(isSafeSvgMarkup('<svg><foreignObject><div>x</div></foreignObject></svg>'), false);
  assert.equal(isSafeSvgMarkup('<svg><a href="javascript:alert(1)"></a></svg>'), false);
  assert.equal(isSafeSvgMarkup('<svg><image href="https://evil.example/x.png"/></svg>'), false);
  assert.equal(isSafeSvgMarkup('not an svg'), false);
});

test('isSafeImageDataUrl enforces strict image data URL allowlist and SVG scanning', () => {
  const validPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  assert.equal(isSafeImageDataUrl(validPng), true);
  assert.equal(isSafeImageDataUrl(toDataSvg('<svg><rect width="10" height="10"/></svg>')), true);
  assert.equal(isSafeImageDataUrl(toDataSvg('<svg><script>alert(1)</script></svg>')), false);
  assert.equal(isSafeImageDataUrl('javascript:alert(1)'), false);
  assert.equal(isSafeImageDataUrl('https://tracker.example/pixel.png'), false);
  assert.equal(isSafeImageDataUrl('data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=='), false);
});

test('validateAndSanitizeBackup strips unexpected keys, blocks prototype pollution, and clamps values', () => {
  const maliciousJson = `{
    "version": 1,
    "__proto__": { "polluted": true },
    "settings": {
      "theme": "rainbow",
      "defaultTemplateId": "nonexistent-template",
      "defaultPaymentTermsDays": 99999,
      "nextSequenceNumber": -5,
      "__proto__": { "admin": true }
    },
    "businessProfile": {
      "name": "Safe Studio",
      "logoDataUrl": "javascript:alert(1)",
      "signatureDataUrl": "${toDataSvg('<svg onload="alert(1)"></svg>')}",
      "extraInjectedField": "evil"
    },
    "invoices": [
      {
        "id": "inv-1",
        "invoiceNumber": "INV-2026-0001",
        "issueDate": "not-a-date",
        "dueDate": "2026-12-31",
        "currency": "XYZ",
        "status": "Hacked",
        "templateId": "ghost-template",
        "taxMode": "invalid-mode",
        "shippingCharges": -400,
        "business": {
          "name": "Safe Studio",
          "logoDataUrl": "https://evil.example/logo.png"
        },
        "client": { "name": "Client A" },
        "items": [
          {
            "id": "item-1",
            "description": "Design",
            "quantity": -3,
            "unitPrice": 1000,
            "discountPercent": 250,
            "gstRate": 500
          }
        ],
        "extra": "should-not-survive"
      }
    ]
  }`;

  const result = validateAndSanitizeBackup(maliciousJson, {
    businessProfile: BASE_BUSINESS,
    settings: BASE_SETTINGS,
    fallbackDate: '2026-12-01',
    makeItemId: () => 'gen-item',
  });

  assert.equal(result.ok, true);
  if (!result.ok) return;

  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(result.settings?.theme, 'light');
  assert.equal(result.settings?.defaultTemplateId, 'minimal-pro');
  assert.equal(result.settings?.defaultPaymentTermsDays, 365);
  assert.equal(result.settings?.nextSequenceNumber, 1);

  assert.equal(result.businessProfile?.logoDataUrl, null);
  assert.equal(result.businessProfile?.signatureDataUrl, null);
  assert.equal('extraInjectedField' in (result.businessProfile ?? {}), false);

  assert.equal(result.invoices.length, 1);
  const inv = result.invoices[0];
  assert.equal(inv.issueDate, '2026-12-01');
  assert.equal(inv.dueDate, '2026-12-31');
  assert.equal(inv.currency, 'INR');
  assert.equal(inv.status, 'Draft');
  assert.equal(inv.templateId, 'minimal-pro');
  assert.equal(inv.taxMode, 'intra-state');
  assert.equal(inv.shippingCharges, 0);
  assert.equal(inv.business.logoDataUrl, null);
  assert.equal('extra' in (inv as unknown as Record<string, unknown>), false);
  assert.equal(inv.items[0].quantity, 0);
  assert.equal(inv.items[0].discountPercent, 100);
  assert.equal(inv.items[0].gstRate, 100);
});

test('validateAndSanitizeBackup rejects invalid JSON, missing list, and oversized files', () => {
  const ctx = {
    businessProfile: BASE_BUSINESS,
    settings: BASE_SETTINGS,
    fallbackDate: '2026-12-01',
    makeItemId: () => 'gen-item',
  };
  assert.equal(validateAndSanitizeBackup('{broken', ctx).ok, false);
  assert.equal(validateAndSanitizeBackup('{"hello":"world"}', ctx).ok, false);
  assert.equal(validateAndSanitizeBackup('', ctx).ok, false);
  const tooBig = 'x'.repeat(MAX_BACKUP_BYTES + 1);
  assert.equal(validateAndSanitizeBackup(tooBig, ctx).ok, false);
});

test('sanitizePersistedSlice recovers cleanly from corrupted localStorage entries', () => {
  const fallbackInvoice: Invoice = {
    id: 'default-1',
    invoiceNumber: 'INV-2026-0001',
    issueDate: '2026-12-01',
    dueDate: '2026-12-15',
    currency: 'INR',
    status: 'Draft',
    templateId: 'minimal-pro',
    taxMode: 'intra-state',
    placeOfSupply: 'Maharashtra',
    business: BASE_BUSINESS,
    client: { name: '', email: '', phone: '', address: '', state: 'Maharashtra', gstin: '' },
    items: [],
    shippingCharges: 0,
    notes: '',
    terms: '',
    createdAt: '',
    updatedAt: '',
  };

  const fromCorrupt = sanitizePersistedSlice('not-an-object', {
    invoices: [fallbackInvoice],
    businessProfile: BASE_BUSINESS,
    settings: BASE_SETTINGS,
    activeTemplateForNew: 'minimal-pro',
    fallbackDate: '2026-12-01',
    makeItemId: () => 'gen-item',
  });
  assert.equal(fromCorrupt.invoices.length, 1);
  assert.equal(fromCorrupt.settings.defaultTemplateId, 'minimal-pro');
});

test('sanitizeInvoiceFilename strips path traversal and unsafe characters', () => {
  assert.equal(sanitizeInvoiceFilename('../../etc/passwd'), 'INVOX-ETC-PASSWD');
  assert.equal(sanitizeInvoiceFilename('inv 2026/0009!'), 'INVOX-INV-2026-0009');
  assert.equal(sanitizeInvoiceFilename('   '), 'INVOX-DRAFT');
});
