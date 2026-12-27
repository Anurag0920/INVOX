import React, { useCallback, useDeferredValue, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download,
  PenTool,
  Printer,
  Save,
  Upload,
  X,
} from 'lucide-react';
import {
  buildNewInvoiceFromProfile,
  createUid,
  useInvoiceStore,
} from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { calculateInvoiceTotals } from '../utils/calculations';
import { CURRENCIES, INDIAN_STATES, INVOICE_STATUSES, TEMPLATES } from '../utils/constants';
import { formatCurrency } from '../utils/currency';
import { getTaxModeLabel, inferStateFromGstin, isValidGstin, resolveTaxMode } from '../utils/gst';
import { exportInvoiceToPdf, printCurrentInvoice } from '../utils/pdf';
import { readAndOptimizeImage } from '../utils/image';
import { ScaledInvoicePreview } from '../components/common/ScaledInvoicePreview';
import { LineItemsEditor } from '../components/editor/LineItemsEditor';
import { SignaturePadModal } from '../components/editor/SignaturePadModal';
import { InvoiceDocument } from '../components/templates/InvoiceDocument';
import type { CurrencyCode, Invoice, InvoiceStatus, TaxMode, TemplateId } from '../types/invoice';

type EditorTab = 'details' | 'parties' | 'items' | 'notes';

export function InvoiceEditorPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const defaultGstRate = useInvoiceStore((s) => s.settings.defaultGstRate);
  const saveInvoice = useInvoiceStore((s) => s.saveInvoice);
  const pushToast = useToastStore((s) => s.push);

  const [draft, setDraft] = useState<Invoice>(() => {
    const state = useInvoiceStore.getState();
    if (id) {
      const existing = state.invoices.find((inv) => inv.id === id);
      if (existing) {
        return {
          ...existing,
          business: { ...existing.business },
          client: { ...existing.client },
          items: existing.items.map((item) => ({ ...item })),
        };
      }
    }
    const tplParam = searchParams.get('template') as TemplateId | null;
    const validTpl = TEMPLATES.some((t) => t.id === tplParam)
      ? tplParam!
      : state.activeTemplateForNew;
    return buildNewInvoiceFromProfile(state.businessProfile, state.settings, validTpl);
  });

  const [activeTab, setActiveTab] = useState<EditorTab>('details');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [exporting, setExporting] = useState(false);
  const [signatureOpen, setSignatureOpen] = useState(false);
  const [pdfMountActive, setPdfMountActive] = useState(false);

  const exportRef = useRef<HTMLDivElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const sigInputRef = useRef<HTMLInputElement | null>(null);
  const tplParam = searchParams.get('template') as TemplateId | null;
  const routeKey = `${id ?? 'new'}::${tplParam ?? ''}`;
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  const [skipNextSyncId, setSkipNextSyncId] = useState<string | null>(null);

  // Reset editor draft whenever navigating between /create, /create/:id, or /create?template=...
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);

    if (id && skipNextSyncId === id) {
      setSkipNextSyncId(null);
    } else {
      const latestState = useInvoiceStore.getState();
      const existing = id ? latestState.invoices.find((inv) => inv.id === id) : undefined;
      if (existing) {
        setDraft({
          ...existing,
          business: { ...existing.business },
          client: { ...existing.client },
          items: existing.items.map((item) => ({ ...item })),
        });
      } else {
        const validTpl = TEMPLATES.some((t) => t.id === tplParam)
          ? tplParam!
          : latestState.activeTemplateForNew;
        setDraft(
          buildNewInvoiceFromProfile(latestState.businessProfile, latestState.settings, validTpl)
        );
      }
      setActiveTab('details');
      setMobilePane('edit');
    }
  }

  const totals = useMemo(
    () => calculateInvoiceTotals(draft.items, draft.taxMode, draft.shippingCharges),
    [draft.items, draft.taxMode, draft.shippingCharges]
  );

  const businessGstinValid = isValidGstin(draft.business.gstin);
  const clientGstinValid = isValidGstin(draft.client.gstin);

  const handleSave = () => {
    if (!draft.invoiceNumber.trim()) {
      pushToast('Please enter an invoice number before saving.', 'error');
      return;
    }
    saveInvoice(draft);
    pushToast(`Saved ${draft.invoiceNumber}`);
    if (!id) {
      setSkipNextSyncId(draft.id);
      void navigate(`/create/${draft.id}`, { replace: true });
    }
  };

  const handleExportPdf = async () => {
    setExporting(true);
    setPdfMountActive(true);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    try {
      if (!exportRef.current) {
        throw new Error('Export node missing');
      }
      const filename = await exportInvoiceToPdf(exportRef.current, draft.invoiceNumber);
      pushToast(`Downloaded ${filename}`);
    } catch {
      pushToast('PDF export failed. Check browser permissions and try again.', 'error');
    } finally {
      setPdfMountActive(false);
      setExporting(false);
    }
  };

  const deferredPreviewInvoice = useDeferredValue(draft);

  const handleItemsChange = useCallback((items: Invoice['items']) => {
    setDraft((prev) => ({ ...prev, items }));
  }, []);

  const handleAddItem = useCallback(() => {
    setDraft((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: createUid('item'),
          description: '',
          hsnSac: '',
          quantity: 1,
          unitPrice: 0,
          discountPercent: 0,
          gstRate: defaultGstRate,
        },
      ],
    }));
  }, [defaultGstRate]);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'logo' | 'signature'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const optimized = await readAndOptimizeImage(file, {
        maxWidth: target === 'logo' ? 640 : 520,
        maxHeight: target === 'logo' ? 280 : 200,
      });
      setDraft((prev) => ({
        ...prev,
        business: {
          ...prev.business,
          [target === 'logo' ? 'logoDataUrl' : 'signatureDataUrl']: optimized,
        },
      }));
      pushToast(target === 'logo' ? 'Logo added to invoice' : 'Signature added');
    } catch (err) {
      pushToast(
        err instanceof Error ? err.message : 'Could not load image file.',
        'error'
      );
    }
  };

  const handlePlaceOfSupplyChange = (newState: string) => {
    setDraft((prev) => ({
      ...prev,
      placeOfSupply: newState,
      taxMode: resolveTaxMode(prev.business.state, newState, prev.taxMode),
    }));
  };

  const handleBusinessStateChange = (newState: string) => {
    setDraft((prev) => ({
      ...prev,
      business: { ...prev.business, state: newState },
      taxMode: resolveTaxMode(newState, prev.placeOfSupply, prev.taxMode),
    }));
  };

  const fieldLabel = 'block text-xs font-semibold text-[#5B626D] dark:text-[#B4BAC5] mb-1.5';
  const inputCls =
    'w-full min-w-0 max-w-full px-3 py-2 text-sm rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13] text-[#17191D] dark:text-white placeholder:text-[#777E87] focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40';

  return (
    <div className="print-page-host flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Editor Toolbar */}
      <div className="no-print border-b border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#12151C] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="font-mono text-sm font-bold text-[#17191D] dark:text-white truncate">
            {draft.invoiceNumber}
          </div>
          <span className="hidden sm:inline text-xs text-[#777E87]">·</span>
          <span className="hidden sm:inline text-xs font-medium text-[#777E87] whitespace-nowrap">
            {getTaxModeLabel(draft.taxMode)}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Mobile Pane Switcher */}
          <div className="flex lg:hidden p-1 rounded-lg bg-[#F1F3F6] dark:bg-[#1D212B]">
            <button
              type="button"
              onClick={() => setMobilePane('edit')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                mobilePane === 'edit'
                  ? 'bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white shadow-sm'
                  : 'text-[#5B626D]'
              }`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                mobilePane === 'preview'
                  ? 'bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white shadow-sm'
                  : 'text-[#5B626D]'
              }`}
            >
              Preview
            </button>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Invoice</span>
          </button>

          <button
            type="button"
            onClick={() => printCurrentInvoice(draft.invoiceNumber)}
            aria-label="Print invoice"
            data-testid="print-invoice-btn"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleExportPdf}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exporting ? 'Exporting...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Split-Screen Editor Body */}
      <div className="print-grid-host flex-1 grid grid-cols-1 lg:grid-cols-12 min-w-0 w-full overflow-x-clip">
        {/* LEFT: Form Panel */}
        <div
          className={`no-print min-w-0 w-full overflow-x-hidden lg:col-span-5 xl:col-span-5 border-r border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#0D0F13] flex flex-col ${
            mobilePane === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Section Tabs */}
          <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#12151C] flex items-center gap-1 overflow-x-auto">
            {(
              [
                { id: 'details', label: 'Details & Tax' },
                { id: 'parties', label: 'Business & Client' },
                { id: 'items', label: `Items (${draft.items.length})` },
                { id: 'notes', label: 'Notes & Sign' },
              ] as { id: EditorTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#17191D] dark:text-white'
                      : 'text-[#777E87] hover:text-[#17191D] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="editor-tab-bg"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#F1F3F6] dark:bg-[#1D212B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 sm:p-5 space-y-5 flex-1 overflow-y-auto">
            {activeTab === 'details' && (
              <div className="space-y-4 min-w-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="invoice-number" className={fieldLabel}>
                      Invoice Number
                    </label>
                    <input
                      id="invoice-number"
                      type="text"
                      value={draft.invoiceNumber}
                      onChange={(e) => setDraft({ ...draft, invoiceNumber: e.target.value })}
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="invoice-status" className={fieldLabel}>
                      Payment Status
                    </label>
                    <select
                      id="invoice-status"
                      value={draft.status}
                      onChange={(e) =>
                        setDraft({ ...draft, status: e.target.value as InvoiceStatus })
                      }
                      className={`${inputCls} cursor-pointer`}
                    >
                      {INVOICE_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="issue-date" className={fieldLabel}>
                      Issue Date
                    </label>
                    <input
                      id="issue-date"
                      type="date"
                      value={draft.issueDate}
                      onChange={(e) => setDraft({ ...draft, issueDate: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="due-date" className={fieldLabel}>
                      Due Date
                    </label>
                    <input
                      id="due-date"
                      type="date"
                      value={draft.dueDate}
                      onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
                      className={inputCls}
                    />
                    {draft.issueDate && draft.dueDate && draft.dueDate < draft.issueDate && (
                      <p className="mt-1 text-[11px] text-amber-600">
                        Due date is earlier than the issue date.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="currency-select" className={fieldLabel}>
                      Currency
                    </label>
                    <select
                      id="currency-select"
                      value={draft.currency}
                      onChange={(e) =>
                        setDraft({ ...draft, currency: e.target.value as CurrencyCode })
                      }
                      className={`${inputCls} cursor-pointer`}
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} ({c.symbol}) — {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="shipping-charges" className={fieldLabel}>
                      Shipping / Extra Charges
                    </label>
                    <input
                      id="shipping-charges"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.01"
                      value={draft.shippingCharges}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          shippingCharges: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className={`${inputCls} font-mono tabular-nums`}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 space-y-3">
                  <div className="text-xs font-bold text-[#17191D] dark:text-white">
                    Indian GST Configuration
                  </div>
                  <div>
                    <label htmlFor="tax-mode" className={fieldLabel}>
                      Tax Mode
                    </label>
                    <select
                      id="tax-mode"
                      value={draft.taxMode}
                      onChange={(e) =>
                        setDraft({ ...draft, taxMode: e.target.value as TaxMode })
                      }
                      className={`${inputCls} cursor-pointer`}
                    >
                      <option value="intra-state">Intra-state (CGST + SGST)</option>
                      <option value="inter-state">Inter-state (IGST)</option>
                      <option value="none">No GST (Non-taxable)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="place-of-supply" className={fieldLabel}>
                      Place of Supply
                    </label>
                    <select
                      id="place-of-supply"
                      value={draft.placeOfSupply}
                      onChange={(e) => handlePlaceOfSupplyChange(e.target.value)}
                      className={`${inputCls} cursor-pointer`}
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s.code} value={s.name}>
                          {s.name} ({s.code})
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-[11px] text-[#777E87]">
                      Matches seller state ({draft.business.state}) → CGST + SGST. Different state → IGST only.
                    </p>
                  </div>
                </div>

                {/* Template Selector Grid */}
                <div>
                  <div className={fieldLabel}>Template Style</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TEMPLATES.map((tpl) => {
                      const active = draft.templateId === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => setDraft({ ...draft, templateId: tpl.id })}
                          className={`px-3 py-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#6577F7] bg-[#6577F7]/8 dark:bg-[#6577F7]/15 text-[#17191D] dark:text-white'
                              : 'border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] text-[#5B626D] dark:text-[#B4BAC5] hover:border-[#C7CCD6]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3 h-3 rounded-sm shrink-0 border border-black/10"
                              style={{ backgroundColor: tpl.accentHex }}
                            />
                            <span className="text-xs font-semibold truncate">{tpl.name}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'parties' && (
              <div className="space-y-5">
                {/* Business */}
                <div className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#17191D] dark:text-white">
                      Your Business
                    </h3>
                    <div className="flex items-center gap-2">
                      <input
                        ref={logoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, 'logo')}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6577F7] hover:underline cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{draft.business.logoDataUrl ? 'Change logo' : 'Upload logo'}</span>
                      </button>
                      {draft.business.logoDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, business: { ...draft.business, logoDataUrl: null } })
                          }
                          aria-label="Remove logo"
                          className="text-[#777E87] hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="biz-name" className={fieldLabel}>Company Name</label>
                    <input
                      id="biz-name"
                      type="text"
                      value={draft.business.name}
                      onChange={(e) =>
                        setDraft({ ...draft, business: { ...draft.business, name: e.target.value } })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="biz-email" className={fieldLabel}>Email</label>
                      <input
                        id="biz-email"
                        type="email"
                        value={draft.business.email}
                        onChange={(e) =>
                          setDraft({ ...draft, business: { ...draft.business, email: e.target.value } })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="biz-phone" className={fieldLabel}>Phone</label>
                      <input
                        id="biz-phone"
                        type="text"
                        value={draft.business.phone}
                        onChange={(e) =>
                          setDraft({ ...draft, business: { ...draft.business, phone: e.target.value } })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="biz-address" className={fieldLabel}>Address</label>
                    <textarea
                      id="biz-address"
                      rows={2}
                      value={draft.business.address}
                      onChange={(e) =>
                        setDraft({ ...draft, business: { ...draft.business, address: e.target.value } })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="biz-state" className={fieldLabel}>Seller State</label>
                      <select
                        id="biz-state"
                        value={draft.business.state}
                        onChange={(e) => handleBusinessStateChange(e.target.value)}
                        className={`${inputCls} cursor-pointer`}
                      >
                        {INDIAN_STATES.map((s) => (
                          <option key={s.code} value={s.name}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="biz-gstin" className={fieldLabel}>GSTIN</label>
                      <input
                        id="biz-gstin"
                        type="text"
                        value={draft.business.gstin}
                        onChange={(e) => {
                          const val = e.target.value.toUpperCase();
                          const inferred = inferStateFromGstin(val);
                          setDraft((prev) => {
                            const nextState = inferred ?? prev.business.state;
                            return {
                              ...prev,
                              business: {
                                ...prev.business,
                                gstin: val,
                                state: nextState,
                              },
                              taxMode: inferred
                                ? resolveTaxMode(nextState, prev.placeOfSupply, prev.taxMode)
                                : prev.taxMode,
                            };
                          });
                        }}
                        placeholder="27AABCM8492K1Z4"
                        className={`${inputCls} font-mono uppercase`}
                      />
                      {!businessGstinValid && (
                        <p className="mt-1 text-[11px] text-amber-600">Standard GSTIN is 15 characters.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Client */}
                <div className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 space-y-3">
                  <h3 className="text-xs font-bold text-[#17191D] dark:text-white">
                    Client / Bill To
                  </h3>
                  <div>
                    <label htmlFor="client-name" className={fieldLabel}>Client Name</label>
                    <input
                      id="client-name"
                      type="text"
                      value={draft.client.name}
                      onChange={(e) =>
                        setDraft({ ...draft, client: { ...draft.client, name: e.target.value } })
                      }
                      placeholder="Client company or individual"
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="client-email" className={fieldLabel}>Email</label>
                      <input
                        id="client-email"
                        type="email"
                        value={draft.client.email}
                        onChange={(e) =>
                          setDraft({ ...draft, client: { ...draft.client, email: e.target.value } })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="client-phone" className={fieldLabel}>Phone</label>
                      <input
                        id="client-phone"
                        type="text"
                        value={draft.client.phone}
                        onChange={(e) =>
                          setDraft({ ...draft, client: { ...draft.client, phone: e.target.value } })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="client-address" className={fieldLabel}>Billing Address</label>
                    <textarea
                      id="client-address"
                      rows={2}
                      value={draft.client.address}
                      onChange={(e) =>
                        setDraft({ ...draft, client: { ...draft.client, address: e.target.value } })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="client-gstin" className={fieldLabel}>Client GSTIN</label>
                    <input
                      id="client-gstin"
                      type="text"
                      value={draft.client.gstin}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        const inferred = inferStateFromGstin(val);
                        setDraft((prev) => ({
                          ...prev,
                          client: { ...prev.client, gstin: val, state: inferred ?? prev.client.state },
                          placeOfSupply: inferred ?? prev.placeOfSupply,
                          taxMode: inferred
                            ? resolveTaxMode(prev.business.state, inferred, prev.taxMode)
                            : prev.taxMode,
                        }));
                      }}
                      placeholder="Optional 15-character GSTIN"
                      className={`${inputCls} font-mono uppercase`}
                    />
                    {!clientGstinValid && (
                      <p className="mt-1 text-[11px] text-amber-600">Standard GSTIN is 15 characters.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'items' && (
              <LineItemsEditor
                items={draft.items}
                currency={draft.currency}
                taxMode={draft.taxMode}
                onChange={handleItemsChange}
                onAddItem={handleAddItem}
              />
            )}

            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="inv-notes" className={fieldLabel}>Notes</label>
                  <textarea
                    id="inv-notes"
                    rows={3}
                    value={draft.notes}
                    onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                    className={inputCls}
                    placeholder="Thank you note or project reference..."
                  />
                </div>
                <div>
                  <label htmlFor="inv-terms" className={fieldLabel}>Terms & Conditions</label>
                  <textarea
                    id="inv-terms"
                    rows={3}
                    value={draft.terms}
                    onChange={(e) => setDraft({ ...draft, terms: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="inv-bank" className={fieldLabel}>Bank / Payment Details</label>
                  <textarea
                    id="inv-bank"
                    rows={2}
                    value={draft.business.bankDetails || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, bankDetails: e.target.value },
                      })
                    }
                    className={`${inputCls} font-mono text-xs`}
                  />
                </div>

                <div className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 space-y-3">
                  <div className="text-xs font-bold text-[#17191D] dark:text-white">
                    Authorized Signature
                  </div>
                  {draft.business.signatureDataUrl && (
                    <div className="p-3 rounded-lg bg-white border border-[#E8EAED] flex items-center justify-between">
                      <img
                        src={draft.business.signatureDataUrl}
                        alt="Saved signature"
                        referrerPolicy="no-referrer"
                        className="max-h-12 object-contain"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            business: { ...draft.business, signatureDataUrl: null },
                          })
                        }
                        className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSignatureOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Draw signature</span>
                    </button>
                    <input
                      ref={sigInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'signature')}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => sigInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload image</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Calculation Summary Footer inside Form Panel */}
          <div className="border-t border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#12151C] px-5 py-3.5 flex items-center justify-between gap-4">
            <div className="text-xs text-[#777E87] font-mono tabular-nums">
              Taxable {formatCurrency(totals.taxableSubtotal, draft.currency)}
              {draft.taxMode === 'intra-state'
                ? ` · CGST ${formatCurrency(totals.totalCgst, draft.currency)} + SGST ${formatCurrency(totals.totalSgst, draft.currency)}`
                : draft.taxMode === 'inter-state'
                  ? ` · IGST ${formatCurrency(totals.totalIgst, draft.currency)}`
                  : ' · No GST'}
              {totals.shippingCharges > 0
                ? ` · Ship ${formatCurrency(totals.shippingCharges, draft.currency)}`
                : ''}
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] font-semibold text-[#777E87]">Grand Total</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-[#17191D] dark:text-white">
                {formatCurrency(totals.grandTotal, draft.currency)}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Real-Time A4 Preview */}
        <div
          className={`lg:col-span-7 xl:col-span-7 bg-[#ECEEF2] dark:bg-[#090B0E] p-4 sm:p-6 lg:p-8 overflow-y-auto print-only-root ${
            mobilePane === 'edit' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="no-print mb-4 flex items-center justify-between gap-2 max-w-[794px] mx-auto">
            <span className="text-xs font-medium text-[#5B626D] dark:text-[#8A92A0]">
              Live A4 Preview · {TEMPLATES.find((t) => t.id === draft.templateId)?.name}
            </span>
            <select
              value={draft.templateId}
              onChange={(e) =>
                setDraft({ ...draft, templateId: e.target.value as TemplateId })
              }
              aria-label="Switch invoice template"
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[#D6DAE0] dark:border-[#252A35] bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white cursor-pointer"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.index}. {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="print-card-shell max-w-[794px] mx-auto rounded-lg shadow-[0_18px_50px_rgba(23,25,29,0.14)] overflow-hidden bg-white">
            <ScaledInvoicePreview invoice={deferredPreviewInvoice} maxScale={1} />
          </div>
        </div>
      </div>

      {/* Off-screen exact 794px clone target mounted only during PDF export */}
      {pdfMountActive && (
        <div className="no-print fixed -left-[10000px] top-0 pointer-events-none" aria-hidden="true">
          <InvoiceDocument invoice={draft} innerRef={exportRef} />
        </div>
      )}

      <SignaturePadModal
        open={signatureOpen}
        onClose={() => setSignatureOpen(false)}
        onSave={(dataUrl) => {
          setDraft((prev) => ({
            ...prev,
            business: { ...prev.business, signatureDataUrl: dataUrl },
          }));
          pushToast('Signature added to invoice');
        }}
      />
    </div>
  );
}
