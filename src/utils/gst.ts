import type { TaxMode } from '../types/invoice';
import { INDIAN_STATES } from './constants';

export function resolveTaxMode(
  businessState: string,
  placeOfSupply: string,
  currentMode: TaxMode
): TaxMode {
  if (currentMode === 'none') return 'none';
  if (!businessState || !placeOfSupply) return currentMode;

  const normalizedBusiness = businessState.trim().toLowerCase();
  const normalizedSupply = placeOfSupply.trim().toLowerCase();

  if (normalizedSupply === 'outside india') {
    return 'inter-state';
  }

  return normalizedBusiness === normalizedSupply ? 'intra-state' : 'inter-state';
}

export function splitGstAmount(
  taxableAmount: number,
  gstRate: number,
  taxMode: TaxMode
): {
  taxAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
} {
  const safeTaxable = Math.max(0, Number.isFinite(taxableAmount) ? taxableAmount : 0);
  const safeRate = Math.max(0, Math.min(100, Number.isFinite(gstRate) ? gstRate : 0));

  if (taxMode === 'none' || safeRate === 0 || safeTaxable === 0) {
    return {
      taxAmount: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
    };
  }

  const rawTax = roundMoney((safeTaxable * safeRate) / 100);

  if (taxMode === 'intra-state') {
    // Split equally between CGST and SGST, preserving exact penny/paisa sum
    const cgst = roundMoney(rawTax / 2);
    const sgst = roundMoney(rawTax - cgst);
    return {
      taxAmount: rawTax,
      cgstAmount: cgst,
      sgstAmount: sgst,
      igstAmount: 0,
    };
  }

  // Inter-state: IGST only, CGST and SGST strictly zero
  return {
    taxAmount: rawTax,
    cgstAmount: 0,
    sgstAmount: 0,
    igstAmount: rawTax,
  };
}

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function getStateCode(stateName: string): string {
  const match = INDIAN_STATES.find(
    (s) => s.name.toLowerCase() === stateName.trim().toLowerCase()
  );
  return match?.code ?? '';
}

export function isValidGstin(gstin: string): boolean {
  if (!gstin.trim()) return true; // Optional field
  const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return regex.test(gstin.trim().toUpperCase());
}

export function inferStateFromGstin(gstin: string): string | null {
  const cleaned = gstin.trim().toUpperCase();
  if (cleaned.length < 2) return null;
  const code = cleaned.slice(0, 2);
  const state = INDIAN_STATES.find((s) => s.code === code);
  return state ? state.name : null;
}

export function getTaxModeLabel(taxMode: TaxMode): string {
  if (taxMode === 'intra-state') return 'Intra-state (CGST + SGST)';
  if (taxMode === 'inter-state') return 'Inter-state (IGST)';
  return 'Non-taxable (No GST)';
}
