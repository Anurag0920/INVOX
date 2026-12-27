import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  AppSettings,
  BusinessDetails,
  Invoice,
  InvoiceItem,
  InvoiceStatus,
  TemplateId,
} from '../types/invoice';
import { generateInvoiceNumber } from '../utils/calculations';
import {
  sanitizeBusinessDetails,
  sanitizePersistedSlice,
  sanitizeSettings,
  validateAndSanitizeBackup,
} from '../utils/validation';

import { useToastStore } from './toastStore';

function formatLocalIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayIso(): string {
  return formatLocalIso(new Date());
}

export function addDaysIso(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) return iso;
  date.setDate(date.getDate() + Math.max(0, Math.floor(days)));
  return formatLocalIso(date);
}

const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      useToastStore
        .getState()
        .push(
          'Browser storage is full. Try removing large uploaded images or exporting old invoices.',
          'error'
        );
    }
  },
  removeItem: (key: string): void => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore removal errors in restricted storage contexts
    }
  },
};

export function createUid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const DEFAULT_BUSINESS_PROFILE: BusinessDetails = {
  name: 'Meridian Design Co.',
  logoDataUrl: null,
  email: 'billing@meridiandesign.in',
  phone: '+91 22 4890 1240',
  address: '402, Trade Centre, Bandra Kurla Complex, Mumbai 400051',
  state: 'Maharashtra',
  gstin: '27AABCM8492K1Z4',
  signatureDataUrl: null,
  bankDetails: 'HDFC Bank · BKC Branch · A/C 50200048192014 · IFSC HDFC0000540',
};

const DEFAULT_SETTINGS: AppSettings = {
  defaultCurrency: 'INR',
  defaultGstRate: 18,
  invoicePrefix: 'INV',
  defaultPaymentTermsDays: 14,
  defaultTermsText:
    'Payment due within 14 days of invoice date. Please quote the invoice number on wire transfers.',
  defaultNotesText: 'Thank you for partnering with us on this engagement.',
  defaultTemplateId: 'minimal-pro',
  theme: 'light',
  nextSequenceNumber: 2,
};

function createExampleInvoice(): Invoice {
  const issue = todayIso();
  const due = addDaysIso(issue, 14);
  return {
    id: 'inv-example-0001',
    invoiceNumber: generateInvoiceNumber('INV', 1),
    issueDate: issue,
    dueDate: due,
    currency: 'INR',
    status: 'Unpaid',
    templateId: 'minimal-pro',
    taxMode: 'intra-state',
    placeOfSupply: 'Maharashtra',
    business: { ...DEFAULT_BUSINESS_PROFILE },
    client: {
      name: 'Aurelia Hospitality Pvt. Ltd.',
      email: 'accounts@aureliahotels.in',
      phone: '+91 22 6120 7800',
      address: '14th Floor, Nariman Point, Mumbai 400021',
      state: 'Maharashtra',
      gstin: '27AAECA5190R1Z9',
    },
    items: [
      {
        id: 'item-ex-1',
        description: 'Brand Identity System & Visual Guidelines (Print + Digital)',
        hsnSac: '998314',
        quantity: 1,
        unitPrice: 85000,
        discountPercent: 0,
        gstRate: 18,
      },
      {
        id: 'item-ex-2',
        description: 'Responsive Web Interface Design & Design System Tokens',
        hsnSac: '998313',
        quantity: 1,
        unitPrice: 62000,
        discountPercent: 5,
        gstRate: 18,
      },
      {
        id: 'item-ex-3',
        description: 'Custom Photography Art Direction & Production Coordination',
        hsnSac: '998386',
        quantity: 2,
        unitPrice: 18500,
        discountPercent: 0,
        gstRate: 18,
      },
    ],
    shippingCharges: 0,
    notes: 'Example invoice provided for first-time demonstration. Edit or remove anytime.',
    terms: DEFAULT_SETTINGS.defaultTermsText,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function buildNewInvoiceFromProfile(
  business: BusinessDetails,
  settings: AppSettings,
  templateOverride?: TemplateId
): Invoice {
  const issue = todayIso();
  const due = addDaysIso(issue, settings.defaultPaymentTermsDays);
  const now = new Date().toISOString();
  const state = business.state || 'Maharashtra';

  return {
    id: createUid('inv'),
    invoiceNumber: generateInvoiceNumber(settings.invoicePrefix, settings.nextSequenceNumber),
    issueDate: issue,
    dueDate: due,
    currency: settings.defaultCurrency,
    status: 'Draft',
    templateId: templateOverride ?? settings.defaultTemplateId,
    taxMode: 'intra-state',
    placeOfSupply: state,
    business: { ...business },
    client: {
      name: '',
      email: '',
      phone: '',
      address: '',
      state,
      gstin: '',
    },
    items: [
      {
        id: createUid('item'),
        description: 'Consulting / Design Services',
        hsnSac: '998314',
        quantity: 1,
        unitPrice: 10000,
        discountPercent: 0,
        gstRate: settings.defaultGstRate,
      },
    ],
    shippingCharges: 0,
    notes: settings.defaultNotesText,
    terms: settings.defaultTermsText,
    createdAt: now,
    updatedAt: now,
  };
}

interface ExportPayload {
  version: 1;
  exportedAt: string;
  businessProfile: BusinessDetails;
  settings: AppSettings;
  invoices: Invoice[];
}

interface InvoiceStoreState {
  invoices: Invoice[];
  businessProfile: BusinessDetails;
  settings: AppSettings;
  activeTemplateForNew: TemplateId;
  // Actions
  saveInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
  duplicateInvoice: (id: string) => Invoice | null;
  updateInvoiceStatus: (id: string, status: InvoiceStatus) => void;
  updateInvoiceTemplate: (id: string, templateId: TemplateId) => void;
  updateBusinessProfile: (patch: Partial<BusinessDetails>) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  setActiveTemplateForNew: (templateId: TemplateId) => void;
  incrementSequenceNumber: () => void;
  exportAllData: () => string;
  importAllData: (jsonText: string) => { ok: boolean; error?: string; count?: number };
  clearAllData: () => void;
  createBlankInvoiceItem: () => InvoiceItem;
}

export const useInvoiceStore = create<InvoiceStoreState>()(
  persist(
    (set, get) => ({
      invoices: [createExampleInvoice()],
      businessProfile: { ...DEFAULT_BUSINESS_PROFILE },
      settings: { ...DEFAULT_SETTINGS },
      activeTemplateForNew: 'minimal-pro',

      saveInvoice: (invoice) => {
        const now = new Date().toISOString();
        set((state) => {
          const exists = state.invoices.some((i) => i.id === invoice.id);
          const updatedRecord: Invoice = { ...invoice, updatedAt: now };
          if (exists) {
            return {
              invoices: state.invoices.map((i) =>
                i.id === invoice.id ? updatedRecord : i
              ),
            };
          }
          // When saving a brand-new invoice, advance sequence number automatically
          return {
            invoices: [{ ...updatedRecord, createdAt: updatedRecord.createdAt || now }, ...state.invoices],
            settings: {
              ...state.settings,
              nextSequenceNumber: state.settings.nextSequenceNumber + 1,
            },
          };
        });
      },

      deleteInvoice: (id) =>
        set((state) => ({
          invoices: state.invoices.filter((i) => i.id !== id),
        })),

      duplicateInvoice: (id) => {
        const state = get();
        const source = state.invoices.find((i) => i.id === id);
        if (!source) return null;
        const now = new Date().toISOString();
        const issue = todayIso();
        const copy: Invoice = {
          ...source,
          id: createUid('inv'),
          invoiceNumber: generateInvoiceNumber(
            state.settings.invoicePrefix,
            state.settings.nextSequenceNumber
          ),
          status: 'Draft',
          issueDate: issue,
          dueDate: addDaysIso(issue, state.settings.defaultPaymentTermsDays),
          business: { ...source.business },
          client: { ...source.client },
          items: source.items.map((item) => ({ ...item, id: createUid('item') })),
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({
          invoices: [copy, ...s.invoices],
          settings: {
            ...s.settings,
            nextSequenceNumber: s.settings.nextSequenceNumber + 1,
          },
        }));
        return copy;
      },

      updateInvoiceStatus: (id, status) =>
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === id ? { ...inv, status, updatedAt: new Date().toISOString() } : inv
          ),
        })),

      updateInvoiceTemplate: (id, templateId) =>
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === id
              ? { ...inv, templateId, updatedAt: new Date().toISOString() }
              : inv
          ),
        })),

      updateBusinessProfile: (patch) =>
        set((state) => ({
          businessProfile: sanitizeBusinessDetails(
            { ...state.businessProfile, ...patch },
            state.businessProfile
          ),
        })),

      updateSettings: (patch) =>
        set((state) => ({
          settings: sanitizeSettings({ ...state.settings, ...patch }, state.settings),
        })),

      setActiveTemplateForNew: (templateId) =>
        set({ activeTemplateForNew: templateId }),

      incrementSequenceNumber: () =>
        set((state) => ({
          settings: {
            ...state.settings,
            nextSequenceNumber: state.settings.nextSequenceNumber + 1,
          },
        })),

      exportAllData: () => {
        const { businessProfile, settings, invoices } = get();
        const payload: ExportPayload = {
          version: 1,
          exportedAt: new Date().toISOString(),
          businessProfile,
          settings,
          invoices,
        };
        return JSON.stringify(payload, null, 2);
      },

      importAllData: (jsonText) => {
        const currentState = get();
        const result = validateAndSanitizeBackup(jsonText, {
          businessProfile: currentState.businessProfile,
          settings: currentState.settings,
          fallbackDate: todayIso(),
          makeItemId: () => createUid('item'),
        });
        if (!result.ok) {
          return { ok: false, error: result.error };
        }

        const maxSeq = result.invoices.reduce((max, inv) => {
          const match = inv.invoiceNumber.match(/(\d+)$/);
          const num = match ? parseInt(match[1], 10) : 0;
          return num > max ? num : max;
        }, 0);

        set((state) => {
          const mergedSettings = result.settings ?? state.settings;
          return {
            invoices: result.invoices,
            businessProfile: result.businessProfile ?? state.businessProfile,
            settings: {
              ...mergedSettings,
              nextSequenceNumber: Math.max(mergedSettings.nextSequenceNumber || 1, maxSeq + 1),
            },
          };
        });
        return { ok: true, count: result.invoices.length };
      },

      clearAllData: () => {
        set({
          invoices: [],
          businessProfile: { ...DEFAULT_BUSINESS_PROFILE },
          settings: { ...DEFAULT_SETTINGS, nextSequenceNumber: 1 },
          activeTemplateForNew: 'minimal-pro',
        });
      },

      createBlankInvoiceItem: () => ({
        id: createUid('item'),
        description: '',
        hsnSac: '',
        quantity: 1,
        unitPrice: 0,
        discountPercent: 0,
        gstRate: get().settings.defaultGstRate,
      }),
    }),
    {
      name: 'invox-studio-storage-v1',
      storage: createJSONStorage(() => safeLocalStorage),
      merge: (persistedState, currentState) => {
        const clean = sanitizePersistedSlice(persistedState, {
          invoices: currentState.invoices,
          businessProfile: currentState.businessProfile,
          settings: currentState.settings,
          activeTemplateForNew: currentState.activeTemplateForNew,
          fallbackDate: todayIso(),
          makeItemId: () => createUid('item'),
        });
        return {
          ...currentState,
          ...clean,
        };
      },
    }
  )
);
