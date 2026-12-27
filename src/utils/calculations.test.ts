import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvoiceTotals,
  calculateItem,
  computeDashboardStats,
  generateInvoiceNumber,
} from './calculations';
import { inferStateFromGstin, isValidGstin, resolveTaxMode, splitGstAmount } from './gst';
import { amountInWords, formatCurrency } from './currency';
import type { Invoice, InvoiceItem } from '../types/invoice';

test('intra-state GST splits 18% on 10,000 into CGST 900 + SGST 900 with zero IGST', () => {
  const result = splitGstAmount(10000, 18, 'intra-state');
  assert.equal(result.taxAmount, 1800);
  assert.equal(result.cgstAmount, 900);
  assert.equal(result.sgstAmount, 900);
  assert.equal(result.igstAmount, 0);
});

test('inter-state GST charges IGST 1800 with zero CGST and SGST', () => {
  const result = splitGstAmount(10000, 18, 'inter-state');
  assert.equal(result.taxAmount, 1800);
  assert.equal(result.cgstAmount, 0);
  assert.equal(result.sgstAmount, 0);
  assert.equal(result.igstAmount, 1800);
});

test('non-taxable mode zeroes all GST components', () => {
  const result = splitGstAmount(10000, 18, 'none');
  assert.equal(result.taxAmount, 0);
  assert.equal(result.cgstAmount, 0);
  assert.equal(result.sgstAmount, 0);
  assert.equal(result.igstAmount, 0);
});

test('resolveTaxMode switches automatically based on state match', () => {
  assert.equal(resolveTaxMode('Maharashtra', 'Maharashtra', 'inter-state'), 'intra-state');
  assert.equal(resolveTaxMode('Maharashtra', 'Karnataka', 'intra-state'), 'inter-state');
  assert.equal(resolveTaxMode('Maharashtra', 'Outside India', 'intra-state'), 'inter-state');
  assert.equal(resolveTaxMode('Maharashtra', 'Maharashtra', 'none'), 'none');
});

test('item calculation applies discount before tax and blocks negative inputs', () => {
  const item: InvoiceItem = {
    id: '1',
    description: 'Design System',
    quantity: 2,
    unitPrice: 25000,
    discountPercent: 10,
    gstRate: 18,
  };
  const calc = calculateItem(item, 'intra-state');
  assert.equal(calc.grossAmount, 50000);
  assert.equal(calc.discountAmount, 5000);
  assert.equal(calc.taxableAmount, 45000);
  assert.equal(calc.cgstAmount, 4050);
  assert.equal(calc.sgstAmount, 4050);
  assert.equal(calc.igstAmount, 0);
  assert.equal(calc.lineTotal, 53100);

  const negativeItem: InvoiceItem = {
    id: '2',
    description: 'Bad',
    quantity: -5,
    unitPrice: -100,
    discountPercent: 150,
    gstRate: 18,
  };
  const safe = calculateItem(negativeItem, 'inter-state');
  assert.equal(safe.grossAmount, 0);
  assert.equal(safe.taxableAmount, 0);
  assert.equal(safe.lineTotal, 0);
});

test('invoice totals aggregate tax slabs and shipping cleanly', () => {
  const items: InvoiceItem[] = [
    { id: 'a', description: 'Brand', quantity: 1, unitPrice: 10000, discountPercent: 0, gstRate: 18 },
    { id: 'b', description: 'Print', quantity: 2, unitPrice: 5000, discountPercent: 0, gstRate: 12 },
  ];
  const totals = calculateInvoiceTotals(items, 'intra-state', 500);
  assert.equal(totals.taxableSubtotal, 20000);
  assert.equal(totals.totalCgst, 1500);
  assert.equal(totals.totalSgst, 1500);
  assert.equal(totals.totalIgst, 0);
  assert.equal(totals.totalTax, 3000);
  assert.equal(totals.shippingCharges, 500);
  assert.equal(totals.grandTotal, 23500);
  assert.equal(totals.taxSlabs.length, 2);
});

test('currency formatting uses Indian grouping for INR', () => {
  assert.equal(formatCurrency(1234567.5, 'INR'), '₹12,34,567.50');
  assert.equal(formatCurrency(1234567.5, 'USD'), '$1,234,567.50');
  assert.equal(amountInWords(11800, 'INR'), 'Eleven Thousand Eight Hundred Rupees Only');
});

test('GSTIN validation and state inference work accurately', () => {
  assert.equal(isValidGstin('27AABCU9603R1ZM'), true);
  assert.equal(isValidGstin('INVALID'), false);
  assert.equal(isValidGstin(''), true);
  assert.equal(inferStateFromGstin('27AABCU9603R1ZM'), 'Maharashtra');
  assert.equal(inferStateFromGstin('29ABCDE1234F1Z5'), 'Karnataka');
});

test('invoice number generation pads sequence numbers', () => {
  const num = generateInvoiceNumber('inv', 7);
  assert.match(num, /^INV-\d{4}-0007$/);
});

test('dashboard KPIs count paid, unpaid, and overdue invoices properly', () => {
  const base: Omit<Invoice, 'id' | 'status' | 'items'> = {
    invoiceNumber: 'INV-2026-0001',
    issueDate: '2026-12-01',
    dueDate: '2026-12-15',
    currency: 'INR',
    templateId: 'minimal-pro',
    taxMode: 'intra-state',
    placeOfSupply: 'Maharashtra',
    business: { name: 'A', logoDataUrl: null, email: '', phone: '', address: '', state: 'Maharashtra', gstin: '', signatureDataUrl: null },
    client: { name: 'B', email: '', phone: '', address: '', state: 'Maharashtra', gstin: '' },
    shippingCharges: 0,
    notes: '',
    terms: '',
    createdAt: '',
    updatedAt: '',
  };
  const stats = computeDashboardStats([
    { ...base, id: '1', status: 'Paid', items: [{ id: 'x', description: 'S', quantity: 1, unitPrice: 1000, discountPercent: 0, gstRate: 18 }] },
    { ...base, id: '2', status: 'Unpaid', items: [{ id: 'y', description: 'S', quantity: 1, unitPrice: 2000, discountPercent: 0, gstRate: 18 }] },
    { ...base, id: '3', status: 'Overdue', items: [{ id: 'z', description: 'S', quantity: 1, unitPrice: 500, discountPercent: 0, gstRate: 0 }] },
  ]);
  assert.equal(stats.totalCount, 3);
  assert.equal(stats.paidCount, 1);
  assert.equal(stats.unpaidCount, 2);
  assert.equal(stats.collectedAmount, 1180);
  assert.equal(stats.outstandingAmount, 2860);
  assert.equal(stats.totalInvoicedAmount, 4040);
});

test('amountInWords handles rounding rollover, paise, zero, and USD cleanly', () => {
  assert.equal(amountInWords(19.999, 'INR'), 'Twenty Rupees Only');
  assert.equal(
    amountInWords(11800.5, 'INR'),
    'Eleven Thousand Eight Hundred Rupees and Fifty Paise Only'
  );
  assert.equal(amountInWords(0, 'INR'), 'Zero Rupees Only');
  assert.equal(
    amountInWords(1250.75, 'USD'),
    'One Thousand Two Hundred Fifty Dollars and Seventy Five Cents Only'
  );
});

test('odd-paisa intra-state GST split preserves exact tax sum', () => {
  const result = splitGstAmount(100.01, 5, 'intra-state');
  assert.equal(result.igstAmount, 0);
  assert.equal(Math.round((result.cgstAmount + result.sgstAmount) * 100), Math.round(result.taxAmount * 100));
});

test('custom GST rate and shipping with discount calculate accurately', () => {
  const items: InvoiceItem[] = [
    { id: 'c1', description: 'Custom Slab', quantity: 3, unitPrice: 1000, discountPercent: 10, gstRate: 15 },
  ];
  const totals = calculateInvoiceTotals(items, 'inter-state', 250);
  assert.equal(totals.grossSubtotal, 3000);
  assert.equal(totals.totalDiscount, 300);
  assert.equal(totals.taxableSubtotal, 2700);
  assert.equal(totals.totalCgst, 0);
  assert.equal(totals.totalSgst, 0);
  assert.equal(totals.totalIgst, 405);
  assert.equal(totals.shippingCharges, 250);
  assert.equal(totals.grandTotal, 3355);
});
