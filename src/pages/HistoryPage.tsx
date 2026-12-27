import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Copy,
  Download,
  Eye,
  Pencil,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { getInvoiceGrandTotal } from '../utils/calculations';
import { formatCurrency, formatDisplayDate } from '../utils/currency';
import { INVOICE_STATUSES, TEMPLATES } from '../utils/constants';
import { exportInvoiceToPdf } from '../utils/pdf';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { ScaledInvoicePreview } from '../components/common/ScaledInvoicePreview';
import { InvoiceDocument } from '../components/templates/InvoiceDocument';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import type { Invoice, InvoiceStatus } from '../types/invoice';

export function HistoryPage() {
  const navigate = useNavigate();
  const invoices = useInvoiceStore((s) => s.invoices);
  const deleteInvoice = useInvoiceStore((s) => s.deleteInvoice);
  const duplicateInvoice = useInvoiceStore((s) => s.duplicateInvoice);
  const updateInvoiceStatus = useInvoiceStore((s) => s.updateInvoiceStatus);
  const pushToast = useToastStore((s) => s.push);

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 150);
  const [statusFilter, setStatusFilter] = useState<'All' | InvoiceStatus>('All');
  const [viewTarget, setViewTarget] = useState<Invoice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Invoice | null>(null);
  const [exportTarget, setExportTarget] = useState<Invoice | null>(null);
  const hiddenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!viewTarget) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setViewTarget(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewTarget]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return invoices
      .filter((inv) => {
        if (statusFilter !== 'All' && inv.status !== statusFilter) return false;
        if (!q) return true;
        return (
          inv.invoiceNumber.toLowerCase().includes(q) ||
          inv.client.name.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
  }, [invoices, debouncedQuery, statusFilter]);

  const handleDownload = async (inv: Invoice) => {
    setExportTarget(inv);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (hiddenRef.current) {
      try {
        const filename = await exportInvoiceToPdf(hiddenRef.current, inv.invoiceNumber);
        pushToast(`Downloaded ${filename}`);
      } catch {
        pushToast('Failed to export PDF.', 'error');
      }
    }
    setExportTarget(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
            Invoice History
          </h1>
          <p className="mt-1 text-sm text-[#5B626D] dark:text-[#8A92A0]">
            {invoices.length} {invoices.length === 1 ? 'record' : 'records'} stored locally in your browser.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#777E87] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by invoice number or client..."
            aria-label="Search invoice history"
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EEF0F4] dark:bg-[#1D212B] overflow-x-auto">
          {(['All', ...INVOICE_STATUSES] as ('All' | InvoiceStatus)[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                statusFilter === s
                  ? 'bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white shadow-sm'
                  : 'text-[#5B626D] dark:text-[#8A92A0]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-base font-semibold text-[#17191D] dark:text-white">
              No matching invoices found
            </p>
            <p className="mt-1 text-sm text-[#777E87]">
              Create a new invoice or clear your search filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E8EAED] dark:divide-[#252A35]">
            {filtered.map((inv) => {
              const total = getInvoiceGrandTotal(inv);
              const tplName = TEMPLATES.find((t) => t.id === inv.templateId)?.name || 'Minimal Pro';
              return (
                <div
                  key={inv.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B]/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-sm font-bold text-[#17191D] dark:text-white">
                        {inv.invoiceNumber}
                      </span>
                      <span className="text-[#C7CCD6]" aria-hidden="true">·</span>
                      <span className="text-sm font-semibold text-[#17191D] dark:text-[#F2F4F8] truncate">
                        {inv.client.name || 'Unnamed Client'}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[#777E87] flex flex-wrap gap-x-2 gap-y-0.5">
                      <span>Issued {formatDisplayDate(inv.issueDate)}</span>
                      <span aria-hidden="true">·</span>
                      <span>Due {formatDisplayDate(inv.dueDate)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tplName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inv.items.length} {inv.items.length === 1 ? 'item' : 'items'}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                    <div className="text-right">
                      <div className="font-mono tabular-nums text-base font-bold text-[#17191D] dark:text-white">
                        {formatCurrency(total, inv.currency)}
                      </div>
                      <select
                        value={inv.status}
                        onChange={(e) => {
                          updateInvoiceStatus(inv.id, e.target.value as InvoiceStatus);
                          pushToast(`Updated ${inv.invoiceNumber} to ${e.target.value}`);
                        }}
                        aria-label={`Update status for ${inv.invoiceNumber}`}
                        className={`mt-1 text-[11px] font-semibold rounded-md border border-[#E8EAED] dark:border-[#252A35] bg-transparent px-2 py-0.5 cursor-pointer ${
                          inv.status === 'Paid'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : inv.status === 'Unpaid'
                              ? 'text-amber-700 dark:text-amber-400'
                              : inv.status === 'Overdue'
                                ? 'text-red-700 dark:text-red-400'
                                : 'text-[#5B626D] dark:text-[#B4BAC5]'
                        }`}
                      >
                        {INVOICE_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setViewTarget(inv)}
                        aria-label={`View ${inv.invoiceNumber}`}
                        title="View invoice"
                        className="p-2 rounded-lg text-[#5B626D] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/create/${inv.id}`)}
                        aria-label={`Edit ${inv.invoiceNumber}`}
                        title="Edit"
                        className="p-2 rounded-lg text-[#5B626D] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = duplicateInvoice(inv.id);
                          if (copy) pushToast(`Duplicated as ${copy.invoiceNumber}`);
                        }}
                        aria-label={`Duplicate ${inv.invoiceNumber}`}
                        title="Duplicate"
                        className="p-2 rounded-lg text-[#5B626D] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(inv)}
                        aria-label={`Download ${inv.invoiceNumber} PDF`}
                        title="Download PDF"
                        className="p-2 rounded-lg text-[#5B626D] hover:text-[#6577F7] hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(inv)}
                        aria-label={`Delete ${inv.invoiceNumber}`}
                        title="Delete"
                        className="p-2 rounded-lg text-[#5B626D] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {viewTarget && (
          <div
            className="no-print fixed inset-0 z-[90] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${viewTarget.invoiceNumber}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewTarget(null)}
              className="absolute inset-0 bg-[#17191D]/60"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#ECEEF2] dark:bg-[#0D0F13] border border-[#E8EAED] dark:border-[#252A35] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-white dark:bg-[#15181F] border-b border-[#E8EAED] dark:border-[#252A35] flex items-center justify-between gap-3">
                <div className="font-mono text-sm font-bold text-[#17191D] dark:text-white">
                  {viewTarget.invoiceNumber}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownload(viewTarget)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = viewTarget.id;
                      setViewTarget(null);
                      void navigate(`/create/${targetId}`);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTarget(null)}
                    aria-label="Close modal"
                    className="p-2 rounded-lg text-[#5B626D] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-6 overflow-y-auto">
                <div className="max-w-[794px] mx-auto shadow-lg rounded-lg overflow-hidden bg-white">
                  <ScaledInvoicePreview invoice={viewTarget} maxScale={1} />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {exportTarget && (
        <div className="fixed -left-[10000px] top-0 pointer-events-none" aria-hidden="true">
          <InvoiceDocument invoice={exportTarget} innerRef={hiddenRef} />
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.invoiceNumber ?? 'invoice'}?`}
        description="This permanently removes the invoice from local storage. Consider downloading a backup in Settings first."
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteInvoice(deleteTarget.id);
            pushToast(`Deleted ${deleteTarget.invoiceNumber}`, 'info');
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
