import type {
  Invoice,
  InvoiceItem,
  InvoiceTotals,
  ItemCalculation,
  TaxMode,
  TaxSlabBreakdown,
} from '../types/invoice';
import { roundMoney, splitGstAmount } from './gst';

export function sanitizePositiveNumber(value: unknown, fallback = 0): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return parsed;
}

export function sanitizePercent(value: unknown): number {
  return Math.min(100, sanitizePositiveNumber(value, 0));
}

export function calculateItem(item: InvoiceItem, taxMode: TaxMode): ItemCalculation {
  const quantity = sanitizePositiveNumber(item.quantity, 0);
  const unitPrice = sanitizePositiveNumber(item.unitPrice, 0);
  const discountPercent = sanitizePercent(item.discountPercent);
  const gstRate = taxMode === 'none' ? 0 : sanitizePercent(item.gstRate);

  const grossAmount = roundMoney(quantity * unitPrice);
  const discountAmount = roundMoney((grossAmount * discountPercent) / 100);
  const taxableAmount = roundMoney(Math.max(0, grossAmount - discountAmount));

  const { taxAmount, cgstAmount, sgstAmount, igstAmount } = splitGstAmount(
    taxableAmount,
    gstRate,
    taxMode
  );

  const lineTotal = roundMoney(taxableAmount + taxAmount);

  return {
    itemId: item.id,
    grossAmount,
    discountAmount,
    taxableAmount,
    gstRate,
    taxAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    lineTotal,
  };
}

export function calculateInvoiceTotals(
  items: InvoiceItem[],
  taxMode: TaxMode,
  shippingCharges = 0
): InvoiceTotals {
  const itemCalculations = items.map((item) => calculateItem(item, taxMode));

  const grossSubtotal = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.grossAmount, 0)
  );
  const totalDiscount = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.discountAmount, 0)
  );
  const taxableSubtotal = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.taxableAmount, 0)
  );
  const totalCgst = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.cgstAmount, 0)
  );
  const totalSgst = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.sgstAmount, 0)
  );
  const totalIgst = roundMoney(
    itemCalculations.reduce((sum, calc) => sum + calc.igstAmount, 0)
  );
  const totalTax = roundMoney(totalCgst + totalSgst + totalIgst);
  const safeShipping = roundMoney(sanitizePositiveNumber(shippingCharges, 0));
  const grandTotal = roundMoney(taxableSubtotal + totalTax + safeShipping);

  const slabMap = new Map<number, TaxSlabBreakdown>();
  if (taxMode !== 'none') {
    for (const calc of itemCalculations) {
      if (calc.taxableAmount <= 0) continue;
      const existing = slabMap.get(calc.gstRate);
      if (existing) {
        existing.taxableAmount = roundMoney(existing.taxableAmount + calc.taxableAmount);
        existing.cgstAmount = roundMoney(existing.cgstAmount + calc.cgstAmount);
        existing.sgstAmount = roundMoney(existing.sgstAmount + calc.sgstAmount);
        existing.igstAmount = roundMoney(existing.igstAmount + calc.igstAmount);
        existing.totalTax = roundMoney(existing.totalTax + calc.taxAmount);
      } else {
        slabMap.set(calc.gstRate, {
          rate: calc.gstRate,
          taxableAmount: calc.taxableAmount,
          cgstAmount: calc.cgstAmount,
          sgstAmount: calc.sgstAmount,
          igstAmount: calc.igstAmount,
          totalTax: calc.taxAmount,
        });
      }
    }
  }

  const taxSlabs = Array.from(slabMap.values()).sort((a, b) => a.rate - b.rate);

  return {
    items: itemCalculations,
    grossSubtotal,
    totalDiscount,
    taxableSubtotal,
    totalCgst,
    totalSgst,
    totalIgst,
    totalTax,
    shippingCharges: safeShipping,
    grandTotal,
    taxSlabs,
  };
}

export function generateInvoiceNumber(prefix: string, sequence: number): string {
  const cleanPrefix = (prefix || 'INV').trim().toUpperCase();
  const year = new Date().getFullYear();
  const padded = String(Math.max(1, Math.floor(sequence))).padStart(4, '0');
  return `${cleanPrefix}-${year}-${padded}`;
}

export function getInvoiceGrandTotal(invoice: Invoice): number {
  return calculateInvoiceTotals(invoice.items, invoice.taxMode, invoice.shippingCharges)
    .grandTotal;
}

export function computeDashboardStats(invoices: Invoice[]) {
  let paidCount = 0;
  let unpaidCount = 0;
  let draftCount = 0;
  let overdueCount = 0;
  let totalInvoicedAmount = 0;
  let collectedAmount = 0;
  let outstandingAmount = 0;

  for (const inv of invoices) {
    const total = getInvoiceGrandTotal(inv);
    totalInvoicedAmount += total;
    if (inv.status === 'Paid') {
      paidCount++;
      collectedAmount += total;
    } else if (inv.status === 'Unpaid') {
      unpaidCount++;
      outstandingAmount += total;
    } else if (inv.status === 'Overdue') {
      overdueCount++;
      outstandingAmount += total;
    } else {
      draftCount++;
    }
  }

  return {
    totalCount: invoices.length,
    paidCount,
    unpaidCount: unpaidCount + overdueCount,
    openCount: unpaidCount,
    overdueCount,
    draftCount,
    totalInvoicedAmount: roundMoney(totalInvoicedAmount),
    collectedAmount: roundMoney(collectedAmount),
    outstandingAmount: roundMoney(outstandingAmount),
  };
}
