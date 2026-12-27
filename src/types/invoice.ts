export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export type InvoiceStatus = 'Draft' | 'Unpaid' | 'Paid' | 'Overdue';

export type TaxMode = 'intra-state' | 'inter-state' | 'none';

export type TemplateId =
  | 'royal-black'
  | 'minimal-pro'
  | 'modern-gradient'
  | 'editorial'
  | 'corporate-blue'
  | 'creative-studio'
  | '3d-aurora'
  | 'neon-edge'
  | 'color-pop'
  | 'glass-studio'
  | 'gradient-flow'
  | 'creative-agency'
  | 'pastel-dream'
  | '3d-abstract'
  | 'midnight-luxe'
  | 'swiss-modern';

export type ThemeMode = 'light' | 'dark';

export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac?: string;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  gstRate: number;
}

export interface BusinessDetails {
  name: string;
  logoDataUrl: string | null;
  email: string;
  phone: string;
  address: string;
  state: string;
  gstin: string;
  signatureDataUrl: string | null;
  bankDetails?: string;
}

export interface ClientDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  gstin: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: CurrencyCode;
  status: InvoiceStatus;
  templateId: TemplateId;
  taxMode: TaxMode;
  placeOfSupply: string;
  business: BusinessDetails;
  client: ClientDetails;
  items: InvoiceItem[];
  shippingCharges: number;
  notes: string;
  terms: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  defaultCurrency: CurrencyCode;
  defaultGstRate: number;
  invoicePrefix: string;
  defaultPaymentTermsDays: number;
  defaultTermsText: string;
  defaultNotesText: string;
  defaultTemplateId: TemplateId;
  theme: ThemeMode;
  nextSequenceNumber: number;
}

export interface ItemCalculation {
  itemId: string;
  grossAmount: number;
  discountAmount: number;
  taxableAmount: number;
  gstRate: number;
  taxAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  lineTotal: number;
}

export interface TaxSlabBreakdown {
  rate: number;
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTax: number;
}

export interface InvoiceTotals {
  items: ItemCalculation[];
  grossSubtotal: number;
  totalDiscount: number;
  taxableSubtotal: number;
  totalCgst: number;
  totalSgst: number;
  totalIgst: number;
  totalTax: number;
  shippingCharges: number;
  grandTotal: number;
  taxSlabs: TaxSlabBreakdown[];
}

export type TemplateCategory =
  | 'Creative & Modern'
  | 'Minimal'
  | 'Luxury'
  | 'Modern'
  | 'Editorial'
  | 'Corporate'
  | 'Creative';

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  index: string;
  category: TemplateCategory;
  tagline: string;
  bestFor: string;
  accentHex: string;
  bgHex: string;
  inkHex: string;
}
