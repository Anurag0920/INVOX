import type {
  AppSettings,
  BusinessDetails,
  ClientDetails,
  CurrencyCode,
  Invoice,
  InvoiceItem,
  InvoiceStatus,
  TaxMode,
  TemplateId,
} from '../types/invoice';
import { CURRENCIES, INVOICE_STATUSES, TEMPLATES } from './constants';

export const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_INVOICE_COUNT = 5000;
export const MAX_ITEMS_PER_INVOICE = 500;
export const MAX_IMAGE_DATA_URL_LENGTH = 400_000;
export const MAX_SVG_DATA_URL_LENGTH = 260_000;

const VALID_CURRENCY_CODES = new Set<string>(CURRENCIES.map((c) => c.code));
const VALID_STATUSES = new Set<string>(INVOICE_STATUSES);
const VALID_TAX_MODES = new Set<string>(['intra-state', 'inter-state', 'none']);
const VALID_TEMPLATE_IDS = new Set<string>(TEMPLATES.map((t) => t.id));
const VALID_THEMES = new Set<string>(['light', 'dark']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/;

const UNSAFE_SVG_PATTERNS: RegExp[] = [
  /<\s*script\b/i,
  /<\s*foreignobject\b/i,
  /<\s*iframe\b/i,
  /<\s*object\b/i,
  /<\s*embed\b/i,
  /<\s*link\b/i,
  /<\s*meta\b/i,
  /<\s*base\b/i,
  /\bon[a-z]+\s*=/i,
  /javascript\s*:/i,
  /vbscript\s*:/i,
  /data\s*:\s*text\/html/i,
];

function hasExternalHref(svgText: string): boolean {
  const lower = svgText.toLowerCase();
  let idx = lower.indexOf('href');
  while (idx !== -1) {
    let cursor = idx + 4;
    while (cursor < lower.length && /\s/.test(lower[cursor])) cursor++;
    if (lower[cursor] === '=') {
      cursor++;
      while (cursor < lower.length && /\s/.test(lower[cursor])) cursor++;
      if (lower[cursor] === '"' || lower[cursor] === "'") cursor++;
      while (cursor < lower.length && /\s/.test(lower[cursor])) cursor++;
      if (
        lower.startsWith('http://', cursor) ||
        lower.startsWith('https://', cursor) ||
        lower.startsWith('//', cursor)
      ) {
        return true;
      }
    }
    idx = lower.indexOf('href', idx + 4);
  }
  return false;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Checks whether decoded SVG markup contains active scripts, event handlers,
 * embedded HTML, or external references that should be rejected on upload/import.
 */
export function isSafeSvgMarkup(svgText: string): boolean {
  if (!svgText || typeof svgText !== 'string') return false;
  if (!/<\s*svg\b/i.test(svgText)) return false;
  if (hasExternalHref(svgText)) return false;
  return !UNSAFE_SVG_PATTERNS.some((pattern) => pattern.test(svgText));
}

function decodeBase64Utf8(base64: string): string | null {
  try {
    const cleaned = base64.replace(/\s+/g, '');
    if (typeof atob === 'function') {
      const binary = atob(cleaned);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Validates that an image data URL is strictly a base64 raster image or a
 * sanitized inline SVG within size limits. Rejects javascript:, http(s):,
 * text/html, and active SVG payloads.
 */
export function isSafeImageDataUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  if (value.length === 0 || value.length > MAX_IMAGE_DATA_URL_LENGTH) return false;
  const match = value.match(SAFE_DATA_IMAGE_RE);
  if (!match) return false;
  if (match[1].toLowerCase() === 'svg+xml') {
    if (value.length > MAX_SVG_DATA_URL_LENGTH) return false;
    const commaIdx = value.indexOf(',');
    if (commaIdx === -1) return false;
    const decoded = decodeBase64Utf8(value.slice(commaIdx + 1));
    if (decoded === null || !isSafeSvgMarkup(decoded)) return false;
  }
  return true;
}

export function sanitizeImageDataUrl(value: unknown): string | null {
  if (value === null || value === undefined || value === '') return null;
  return isSafeImageDataUrl(value) ? value : null;
}

export function sanitizeString(value: unknown, maxLength: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

export function sanitizeNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  if (num < min) return min;
  if (num > max) return max;
  return num;
}

export function sanitizeIsoDate(value: unknown, fallback: string): string {
  if (typeof value !== 'string' || !ISO_DATE_RE.test(value)) return fallback;
  const parsed = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(parsed) ? fallback : value;
}

export function sanitizeTemplateId(value: unknown, fallback: TemplateId): TemplateId {
  return typeof value === 'string' && VALID_TEMPLATE_IDS.has(value)
    ? (value as TemplateId)
    : fallback;
}

export function sanitizeCurrency(value: unknown, fallback: CurrencyCode): CurrencyCode {
  return typeof value === 'string' && VALID_CURRENCY_CODES.has(value)
    ? (value as CurrencyCode)
    : fallback;
}

export function sanitizeStatus(value: unknown, fallback: InvoiceStatus): InvoiceStatus {
  return typeof value === 'string' && VALID_STATUSES.has(value)
    ? (value as InvoiceStatus)
    : fallback;
}

export function sanitizeTaxMode(value: unknown, fallback: TaxMode): TaxMode {
  return typeof value === 'string' && VALID_TAX_MODES.has(value)
    ? (value as TaxMode)
    : fallback;
}

export function sanitizeBusinessDetails(
  raw: unknown,
  defaults: BusinessDetails
): BusinessDetails {
  if (!isPlainRecord(raw)) return { ...defaults };
  return {
    name: sanitizeString(raw.name, 200, defaults.name),
    logoDataUrl:
      raw.logoDataUrl === undefined
        ? defaults.logoDataUrl
        : sanitizeImageDataUrl(raw.logoDataUrl),
    email: sanitizeString(raw.email, 200, defaults.email),
    phone: sanitizeString(raw.phone, 60, defaults.phone),
    address: sanitizeString(raw.address, 600, defaults.address),
    state: sanitizeString(raw.state, 100, defaults.state),
    gstin: sanitizeString(raw.gstin, 30, defaults.gstin),
    signatureDataUrl:
      raw.signatureDataUrl === undefined
        ? defaults.signatureDataUrl
        : sanitizeImageDataUrl(raw.signatureDataUrl),
    bankDetails:
      raw.bankDetails === undefined
        ? defaults.bankDetails
        : sanitizeString(raw.bankDetails, 600, defaults.bankDetails ?? ''),
  };
}

export function sanitizeClientDetails(
  raw: unknown,
  fallbackState = 'Maharashtra'
): ClientDetails {
  if (!isPlainRecord(raw)) {
    return { name: '', email: '', phone: '', address: '', state: fallbackState, gstin: '' };
  }
  return {
    name: sanitizeString(raw.name, 200, ''),
    email: sanitizeString(raw.email, 200, ''),
    phone: sanitizeString(raw.phone, 60, ''),
    address: sanitizeString(raw.address, 600, ''),
    state: sanitizeString(raw.state, 100, fallbackState),
    gstin: sanitizeString(raw.gstin, 30, ''),
  };
}

export function sanitizeInvoiceItem(raw: unknown, makeId: () => string): InvoiceItem | null {
  if (!isPlainRecord(raw)) return null;
  const rawId = typeof raw.id === 'string' && raw.id.trim().length > 0 ? raw.id.trim().slice(0, 80) : makeId();
  return {
    id: rawId,
    description: sanitizeString(raw.description, 500, ''),
    hsnSac: sanitizeString(raw.hsnSac, 32, ''),
    quantity: sanitizeNumber(raw.quantity, 0, 1_000_000, 0),
    unitPrice: sanitizeNumber(raw.unitPrice, 0, 1_000_000_000, 0),
    discountPercent: sanitizeNumber(raw.discountPercent, 0, 100, 0),
    gstRate: sanitizeNumber(raw.gstRate, 0, 100, 0),
  };
}

export function sanitizeInvoice(
  raw: unknown,
  defaults: {
    businessProfile: BusinessDetails;
    defaultTemplateId: TemplateId;
    fallbackDate: string;
    makeItemId: () => string;
  }
): Invoice | null {
  if (!isPlainRecord(raw)) return null;
  const id = sanitizeString(raw.id, 100, '').trim();
  const invoiceNumber = sanitizeString(raw.invoiceNumber, 80, '').trim();
  if (!id || !invoiceNumber) return null;

  const placeOfSupply = sanitizeString(raw.placeOfSupply, 100, 'Maharashtra');
  const rawItems = Array.isArray(raw.items) ? raw.items.slice(0, MAX_ITEMS_PER_INVOICE) : [];
  const items: InvoiceItem[] = [];
  for (const item of rawItems) {
    const clean = sanitizeInvoiceItem(item, defaults.makeItemId);
    if (clean) items.push(clean);
  }

  const nowIso = new Date().toISOString();
  return {
    id,
    invoiceNumber,
    issueDate: sanitizeIsoDate(raw.issueDate, defaults.fallbackDate),
    dueDate: sanitizeIsoDate(raw.dueDate, defaults.fallbackDate),
    currency: sanitizeCurrency(raw.currency, 'INR'),
    status: sanitizeStatus(raw.status, 'Draft'),
    templateId: sanitizeTemplateId(raw.templateId, defaults.defaultTemplateId),
    taxMode: sanitizeTaxMode(raw.taxMode, 'intra-state'),
    placeOfSupply,
    business: sanitizeBusinessDetails(raw.business, defaults.businessProfile),
    client: sanitizeClientDetails(raw.client, placeOfSupply),
    items,
    shippingCharges: sanitizeNumber(raw.shippingCharges, 0, 1_000_000_000, 0),
    notes: sanitizeString(raw.notes, 2000, ''),
    terms: sanitizeString(raw.terms, 2000, ''),
    createdAt: sanitizeString(raw.createdAt, 64, nowIso) || nowIso,
    updatedAt: sanitizeString(raw.updatedAt, 64, nowIso) || nowIso,
  };
}

export function sanitizeSettings(raw: unknown, current: AppSettings): AppSettings {
  if (!isPlainRecord(raw)) return { ...current };
  return {
    defaultCurrency: sanitizeCurrency(raw.defaultCurrency, current.defaultCurrency),
    defaultGstRate: sanitizeNumber(raw.defaultGstRate, 0, 100, current.defaultGstRate),
    invoicePrefix: sanitizeString(raw.invoicePrefix, 24, current.invoicePrefix).trim().toUpperCase() || current.invoicePrefix,
    defaultPaymentTermsDays: Math.floor(
      sanitizeNumber(raw.defaultPaymentTermsDays, 0, 365, current.defaultPaymentTermsDays)
    ),
    defaultTermsText: sanitizeString(raw.defaultTermsText, 2000, current.defaultTermsText),
    defaultNotesText: sanitizeString(raw.defaultNotesText, 2000, current.defaultNotesText),
    defaultTemplateId: sanitizeTemplateId(raw.defaultTemplateId, current.defaultTemplateId),
    theme:
      typeof raw.theme === 'string' && VALID_THEMES.has(raw.theme)
        ? (raw.theme as 'light' | 'dark')
        : current.theme,
    nextSequenceNumber: Math.floor(
      sanitizeNumber(raw.nextSequenceNumber, 1, 9_999_999, current.nextSequenceNumber)
    ),
  };
}

export interface SanitizedBackupResult {
  ok: true;
  invoices: Invoice[];
  businessProfile?: BusinessDetails;
  settings?: AppSettings;
}

export type BackupValidationResult =
  | SanitizedBackupResult
  | { ok: false; error: string };

/**
 * Parses and strictly allowlist-sanitizes an imported INVOX JSON backup file.
 * Blocks oversized payloads, invalid structures, unsafe image URLs, and
 * prototype-pollution keys (__proto__, constructor, prototype).
 */
export function validateAndSanitizeBackup(
  jsonText: string,
  current: {
    businessProfile: BusinessDetails;
    settings: AppSettings;
    fallbackDate: string;
    makeItemId: () => string;
  }
): BackupValidationResult {
  if (typeof jsonText !== 'string' || jsonText.length === 0) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  if (jsonText.length > MAX_BACKUP_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 5 MB limit.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'Could not parse JSON backup file.' };
  }

  if (!isPlainRecord(parsed) || !Array.isArray(parsed.invoices)) {
    return { ok: false, error: 'Invalid backup format: missing invoices list.' };
  }

  if (parsed.invoices.length > MAX_INVOICE_COUNT) {
    return { ok: false, error: `Backup contains too many invoices (max ${MAX_INVOICE_COUNT}).` };
  }

  const businessProfile = isPlainRecord(parsed.businessProfile)
    ? sanitizeBusinessDetails(parsed.businessProfile, current.businessProfile)
    : undefined;

  const settings = isPlainRecord(parsed.settings)
    ? sanitizeSettings(parsed.settings, current.settings)
    : undefined;

  const baseBusiness = businessProfile ?? current.businessProfile;
  const defaultTemplateId = settings?.defaultTemplateId ?? current.settings.defaultTemplateId;

  const invoices: Invoice[] = [];
  for (const rawInv of parsed.invoices) {
    const clean = sanitizeInvoice(rawInv, {
      businessProfile: baseBusiness,
      defaultTemplateId,
      fallbackDate: current.fallbackDate,
      makeItemId: current.makeItemId,
    });
    if (clean) invoices.push(clean);
  }

  return { ok: true, invoices, businessProfile, settings };
}

/**
 * Safely merges persisted localStorage state with defaults so corrupted or
 * manually altered storage entries never crash the application.
 */
export function sanitizePersistedSlice(
  persisted: unknown,
  defaults: {
    invoices: Invoice[];
    businessProfile: BusinessDetails;
    settings: AppSettings;
    activeTemplateForNew: TemplateId;
    fallbackDate: string;
    makeItemId: () => string;
  }
): {
  invoices: Invoice[];
  businessProfile: BusinessDetails;
  settings: AppSettings;
  activeTemplateForNew: TemplateId;
} {
  if (!isPlainRecord(persisted)) {
    return {
      invoices: defaults.invoices,
      businessProfile: defaults.businessProfile,
      settings: defaults.settings,
      activeTemplateForNew: defaults.activeTemplateForNew,
    };
  }

  const businessProfile = sanitizeBusinessDetails(
    persisted.businessProfile,
    defaults.businessProfile
  );
  const settings = sanitizeSettings(persisted.settings, defaults.settings);
  const activeTemplateForNew = sanitizeTemplateId(
    persisted.activeTemplateForNew,
    defaults.activeTemplateForNew
  );

  let invoices = defaults.invoices;
  if (Array.isArray(persisted.invoices)) {
    const cleaned: Invoice[] = [];
    for (const rawInv of persisted.invoices.slice(0, MAX_INVOICE_COUNT)) {
      const inv = sanitizeInvoice(rawInv, {
        businessProfile,
        defaultTemplateId: settings.defaultTemplateId,
        fallbackDate: defaults.fallbackDate,
        makeItemId: defaults.makeItemId,
      });
      if (inv) cleaned.push(inv);
    }
    invoices = cleaned;
  }

  return { invoices, businessProfile, settings, activeTemplateForNew };
}
