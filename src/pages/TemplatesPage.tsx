import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Eye, Search, X } from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { TEMPLATE_CATEGORIES, TEMPLATES } from '../utils/constants';
import { TemplateMiniPreview } from '../components/templates/TemplateMiniPreview';
import { ScaledInvoicePreview } from '../components/common/ScaledInvoicePreview';
import type { Invoice, TemplateCategory, TemplateId } from '../types/invoice';

type CategoryFilter = 'All' | TemplateCategory;

interface GalleryCardProps {
  template: (typeof TEMPLATES)[number];
  businessName: string;
  isDefault: boolean;
  onPreview: (id: TemplateId) => void;
  onUse: (id: TemplateId) => void;
  onSetDefault: (id: TemplateId, name: string) => void;
}

const TemplateGalleryCard = React.memo(function TemplateGalleryCard({
  template,
  businessName,
  isDefault,
  onPreview,
  onUse,
  onSetDefault,
}: GalleryCardProps) {
  return (
    <article className="group rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] overflow-hidden flex flex-col hover:border-[#6577F7]/50 hover:shadow-[0_12px_28px_rgba(23,25,29,0.06)] transition-[border-color,box-shadow] duration-200">
      <button
        type="button"
        onClick={() => onPreview(template.id)}
        aria-label={`Preview ${template.name} full size`}
        className="relative p-4 bg-[#F1F3F6] dark:bg-[#1D212B] border-b border-[#E8EAED] dark:border-[#252A35] w-full text-left cursor-pointer"
      >
        <div className="rounded-md overflow-hidden shadow-sm bg-white transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
          <TemplateMiniPreview templateId={template.id} businessName={businessName} />
        </div>
        <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-0 flex items-center justify-center bg-[#17191D]/12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#17191D]/90 text-white text-xs font-medium shadow-md">
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </span>
        </span>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-[#777E87]">
              {template.index} · {template.category}
            </span>
            {isDefault && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6577F7]">
                <Check className="w-3.5 h-3.5" /> Default
              </span>
            )}
          </div>
          <h2 className="mt-1.5 text-lg font-bold text-[#17191D] dark:text-white">
            {template.name}
          </h2>
          <p className="mt-1 text-xs text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
            {template.tagline}
          </p>
          <p className="mt-2 text-[11px] text-[#777E87]">
            Best for: {template.bestFor}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUse(template.id)}
            className="flex-1 py-2.5 px-3 rounded-lg bg-[#17191D] dark:bg-[#6577F7] hover:bg-[#2A2D34] dark:hover:bg-[#5263E3] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Use Template
          </button>
          <button
            type="button"
            onClick={() => onPreview(template.id)}
            aria-label={`Open full preview of ${template.name}`}
            className="py-2.5 px-3 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-medium text-[#5B626D] dark:text-[#B4BAC5] hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="sr-only sm:not-sr-only">Preview</span>
          </button>
          {!isDefault && (
            <button
              type="button"
              onClick={() => onSetDefault(template.id, template.name)}
              title="Set as default template"
              className="py-2.5 px-2.5 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-[11px] font-medium text-[#5B626D] dark:text-[#B4BAC5] hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors whitespace-nowrap cursor-pointer"
            >
              Default
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export function TemplatesPage() {
  const navigate = useNavigate();
  const firstInvoice = useInvoiceStore((s) => s.invoices[0]);
  const businessProfile = useInvoiceStore((s) => s.businessProfile);
  const defaultTemplateId = useInvoiceStore((s) => s.settings.defaultTemplateId);
  const defaultCurrency = useInvoiceStore((s) => s.settings.defaultCurrency);
  const defaultTermsText = useInvoiceStore((s) => s.settings.defaultTermsText);
  const updateSettings = useInvoiceStore((s) => s.updateSettings);
  const setActiveTemplateForNew = useInvoiceStore((s) => s.setActiveTemplateForNew);
  const pushToast = useToastStore((s) => s.push);

  const [category, setCategory] = useState<CategoryFilter>('All');
  const [search, setSearch] = useState('');
  const [previewId, setPreviewId] = useState<TemplateId | null>(null);

  useEffect(() => {
    if (!previewId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewId]);

  const filteredTemplates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TEMPLATES.filter((tpl) => {
      if (category !== 'All' && tpl.category !== category) return false;
      if (!q) return true;
      return (
        tpl.name.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q) ||
        tpl.tagline.toLowerCase().includes(q) ||
        tpl.bestFor.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  // Real invoice data is constructed ONLY when user opens the full preview modal.
  const modalInvoice = useMemo<Invoice | null>(() => {
    if (!previewId) return null;
    if (firstInvoice) return { ...firstInvoice, templateId: previewId };
    return {
      id: 'gallery-preview',
      invoiceNumber: 'INV-2026-0001',
      issueDate: '2026-12-27',
      dueDate: '2027-01-10',
      currency: defaultCurrency,
      status: 'Unpaid',
      templateId: previewId,
      taxMode: 'intra-state',
      placeOfSupply: businessProfile.state || 'Maharashtra',
      business: businessProfile,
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
          id: 'g1',
          description: 'Brand Identity System & Visual Guidelines',
          hsnSac: '998314',
          quantity: 1,
          unitPrice: 85000,
          discountPercent: 0,
          gstRate: 18,
        },
        {
          id: 'g2',
          description: 'Web Interface Design & Token Architecture',
          hsnSac: '998313',
          quantity: 1,
          unitPrice: 62000,
          discountPercent: 5,
          gstRate: 18,
        },
      ],
      shippingCharges: 0,
      notes: 'Thank you for partnering with us.',
      terms: defaultTermsText,
      createdAt: '',
      updatedAt: '',
    };
  }, [previewId, firstInvoice, businessProfile, defaultCurrency, defaultTermsText]);

  const handleUseTemplate = useCallback(
    (id: TemplateId) => {
      setActiveTemplateForNew(id);
      void navigate(`/create?template=${id}`);
    },
    [setActiveTemplateForNew, navigate]
  );

  const handleSetDefault = useCallback(
    (id: TemplateId, name: string) => {
      updateSettings({ defaultTemplateId: id });
      setActiveTemplateForNew(id);
      pushToast(`${name} set as default template`);
    },
    [updateSettings, setActiveTemplateForNew, pushToast]
  );

  const previewMeta = TEMPLATES.find((t) => t.id === previewId) || null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
            Template Gallery
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5B626D] dark:text-[#9CA3AF]">
            Select a template to open it in the invoice editor.
          </p>
        </div>
        <div className="text-xs font-mono text-[#777E87] shrink-0">
          {filteredTemplates.length} of {TEMPLATES.length} templates
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex items-center gap-1.5 flex-wrap"
          role="tablist"
          aria-label="Filter templates by category"
        >
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#17191D] dark:bg-[#6577F7] text-white'
                    : 'bg-white dark:bg-[#15181F] border border-[#E8EAED] dark:border-[#252A35] text-[#5B626D] dark:text-[#B4BAC5] hover:border-[#C7CCD6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#777E87] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates..."
            aria-label="Search invoice templates"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white placeholder:text-[#777E87] focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40"
          />
        </div>
      </div>

      {/* Template Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] py-16 px-6 text-center">
          <p className="text-base font-semibold text-[#17191D] dark:text-white">
            No templates match &ldquo;{search}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#777E87]">
            Try another keyword or reset the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSearch('');
            }}
            className="mt-5 px-4 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-xs font-semibold cursor-pointer"
          >
            Show all templates
          </button>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTemplates.map((tpl) => (
            <TemplateGalleryCard
              key={tpl.id}
              template={tpl}
              businessName={businessProfile.name}
              isDefault={defaultTemplateId === tpl.id}
              onPreview={setPreviewId}
              onUse={handleUseTemplate}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      )}

      {/* Full-Size Live Preview Modal (loads heavy A4 DOM only on demand) */}
      <AnimatePresence>
        {previewId && previewMeta && modalInvoice && (
          <div
            className="no-print fixed inset-0 z-[90] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewMeta.name} full preview`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setPreviewId(null)}
              className="absolute inset-0 bg-[#17191D]/60"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#ECEEF2] dark:bg-[#0D0F13] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-white dark:bg-[#15181F] border-b border-[#E8EAED] dark:border-[#252A35] flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#17191D] dark:text-white">
                    {previewMeta.index}. {previewMeta.name}
                  </h3>
                  <p className="text-xs text-[#777E87]">{previewMeta.tagline}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      handleUseTemplate(previewMeta.id);
                      setPreviewId(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-xs font-semibold cursor-pointer"
                  >
                    Use Template
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewId(null)}
                    aria-label="Close preview"
                    className="p-2 rounded-lg text-[#5B626D] hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <div className="max-w-[794px] mx-auto rounded-lg shadow-lg overflow-hidden bg-white">
                  <ScaledInvoicePreview invoice={modalInvoice} maxScale={1} />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
