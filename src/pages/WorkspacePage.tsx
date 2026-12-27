import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpDown,
  Copy,
  Download,
  Pencil,
  Search,
  Trash2,
} from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { computeDashboardStats, getInvoiceGrandTotal } from '../utils/calculations';
import { formatCurrency, formatDisplayDate } from '../utils/currency';
import { INVOICE_STATUSES } from '../utils/constants';
import { exportInvoiceToPdf } from '../utils/pdf';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { InvoiceDocument } from '../components/templates/InvoiceDocument';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import type { Invoice, InvoiceStatus } from '../types/invoice';

type StatusFilter = 'All' | InvoiceStatus;
type DateFilter = 'all' | 'this-month' | 'last-30';
type SortKey = 'newest' | 'oldest' | 'amount-desc' | 'amount-asc';

export function WorkspacePage() {
  const navigate = useNavigate();
  const invoices = useInvoiceStore((s) => s.invoices);
  const settings = useInvoiceStore((s) => s.settings);
  const deleteInvoice = useInvoiceStore((s) => s.deleteInvoice);
  const duplicateInvoice = useInvoiceStore((s) => s.duplicateInvoice);
  const updateInvoiceStatus = useInvoiceStore((s) => s.updateInvoiceStatus);
  const pushToast = useToastStore((s) => s.push);

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 150);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('newest');
  const [deleteTarget, setDeleteTarget] = useState<Invoice | null>(null);
  const [exportTarget, setExportTarget] = useState<Invoice | null>(null);
  const hiddenExportRef = useRef<HTMLDivElement | null>(null);

  const stats = useMemo(() => computeDashboardStats(invoices), [invoices]);
  const hasMixedCurrencies = useMemo(
    () => new Set(invoices.map((i) => i.currency)).size > 1,
    [invoices]
  );

  const filteredInvoices = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const list = invoices.filter((inv) => {
      if (statusFilter !== 'All' && inv.status !== statusFilter) return false;
      if (q) {
        const hitNum = inv.invoiceNumber.toLowerCase().includes(q);
        const hitClient = inv.client.name.toLowerCase().includes(q);
        if (!hitNum && !hitClient) return false;
      }
      if (dateFilter !== 'all' && inv.issueDate) {
        const issue = new Date(`${inv.issueDate}T00:00:00`);
        if (dateFilter === 'this-month' && issue < startOfMonth) return false;
        if (dateFilter === 'last-30' && issue < thirtyDaysAgo) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'newest') return (b.issueDate || b.createdAt).localeCompare(a.issueDate || a.createdAt);
      if (sortBy === 'oldest') return (a.issueDate || a.createdAt).localeCompare(b.issueDate || b.createdAt);
      const totalA = getInvoiceGrandTotal(a);
      const totalB = getInvoiceGrandTotal(b);
      return sortBy === 'amount-desc' ? totalB - totalA : totalA - totalB;
    });

    return list;
  }, [invoices, debouncedQuery, statusFilter, dateFilter, sortBy]);

  const handleDuplicate = (inv: Invoice) => {
    const copy = duplicateInvoice(inv.id);
    if (copy) {
      pushToast(`Duplicated as ${copy.invoiceNumber}`);
    }
  };

  const handleQuickExport = async (inv: Invoice) => {
    setExportTarget(inv);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (hiddenExportRef.current) {
      try {
        const filename = await exportInvoiceToPdf(hiddenExportRef.current, inv.invoiceNumber);
        pushToast(`Downloaded ${filename}`);
      } catch {
        pushToast('Could not generate PDF. Please try again.', 'error');
      }
    }
    setExportTarget(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Row */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
          Invoice Workspace
        </h1>
        <p className="mt-1 text-sm text-[#5B626D] dark:text-[#8A92A0]">
          Track billing status, filter saved invoices, and manage your records.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Invoices', value: String(stats.totalCount), sub: `${stats.draftCount} draft` },
          { label: 'Paid Invoices', value: String(stats.paidCount), sub: formatCurrency(stats.collectedAmount, settings.defaultCurrency) },
          { label: 'Unpaid / Overdue', value: String(stats.unpaidCount), sub: formatCurrency(stats.outstandingAmount, settings.defaultCurrency) },
          { label: 'Total Invoiced', value: formatCurrency(stats.totalInvoicedAmount, settings.defaultCurrency), sub: hasMixedCurrencies ? 'Mixed currencies (unconverted)' : 'Across all statuses' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-5 hover:border-[#D6DAE0] dark:hover:border-[#323947] transition-colors"
          >
            <div className="text-xs font-medium text-[#777E87] dark:text-[#8A92A0]">{kpi.label}</div>
            <div className="mt-2 text-lg sm:text-2xl font-bold tracking-tight font-mono tabular-nums text-[#17191D] dark:text-white">
              {kpi.value}
            </div>
            <div className="mt-1 text-xs text-[#777E87] dark:text-[#8A92A0] font-mono tabular-nums truncate">
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#777E87] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search invoice # or client..."
            aria-label="Search invoices"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#0D0F13] text-[#17191D] dark:text-white placeholder:text-[#777E87] focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F1F3F6] dark:bg-[#1D212B]" role="tablist" aria-label="Filter by status">
            {(['All', ...INVOICE_STATUSES] as StatusFilter[]).map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === status
                    ? 'bg-white dark:bg-[#15181F] text-[#17191D] dark:text-white shadow-sm'
                    : 'text-[#5B626D] dark:text-[#8A92A0] hover:text-[#17191D] dark:hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as DateFilter)}
            aria-label="Filter by date"
            className="px-3 py-2 text-xs font-medium rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40 cursor-pointer"
          >
            <option value="all">All dates</option>
            <option value="this-month">This month</option>
            <option value="last-30">Last 30 days</option>
          </select>

          <div className="relative inline-flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#777E87] absolute left-2.5 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort invoices"
              className="pl-8 pr-3 py-2 text-xs font-medium rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40 cursor-pointer"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Invoices Table / List */}
      <div className="mt-4 rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] overflow-hidden">
        {filteredInvoices.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-base font-semibold text-[#17191D] dark:text-white">
              {invoices.length === 0 ? 'No invoices saved yet' : 'No invoices match your filters'}
            </p>
            <p className="mt-1 text-sm text-[#777E87] dark:text-[#8A92A0]">
              {invoices.length === 0
                ? 'Create your first invoice in the editor.'
                : 'Try adjusting your search query, status tab, or date filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                if (invoices.length === 0) void navigate('/create');
                else {
                  setQuery('');
                  setStatusFilter('All');
                  setDateFilter('all');
                }
              }}
              className="mt-5 px-4 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {invoices.length === 0 ? 'Create your first invoice' : 'Clear filters'}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#777E87] dark:text-[#8A92A0]">
                  <th className="py-3.5 px-5 whitespace-nowrap">Invoice #</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Client</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Issue Date</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Amount</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#252A35]">
                {filteredInvoices.map((inv) => {
                  const total = getInvoiceGrandTotal(inv);
                  return (
                    <tr
                      key={inv.id}
                      className="hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B]/60 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => navigate(`/create/${inv.id}`)}
                          className="font-mono text-sm font-semibold text-[#17191D] dark:text-white hover:text-[#6577F7] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {inv.invoiceNumber}
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-sm font-medium text-[#17191D] dark:text-[#F2F4F8] truncate max-w-[240px]">
                          {inv.client.name || 'Unnamed Client'}
                        </div>
                        <div className="text-xs text-[#777E87] truncate max-w-[240px]">
                          {inv.placeOfSupply}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5B626D] dark:text-[#B4BAC5] whitespace-nowrap font-mono tabular-nums">
                        {formatDisplayDate(inv.issueDate)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <select
                          value={inv.status}
                          onChange={(e) => {
                            updateInvoiceStatus(inv.id, e.target.value as InvoiceStatus);
                            pushToast(`${inv.invoiceNumber} marked as ${e.target.value}`);
                          }}
                          aria-label={`Change status for ${inv.invoiceNumber}`}
                          className={`text-xs font-semibold rounded-md border border-[#E8EAED] dark:border-[#252A35] bg-transparent px-2 py-1 cursor-pointer ${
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
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-sm font-semibold text-[#17191D] dark:text-white whitespace-nowrap">
                        {formatCurrency(total, inv.currency)}
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => navigate(`/create/${inv.id}`)}
                            aria-label={`Edit ${inv.invoiceNumber}`}
                            title="Edit invoice"
                            className="p-2 rounded-lg text-[#5B626D] dark:text-[#8A92A0] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] transition-colors cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDuplicate(inv)}
                            aria-label={`Duplicate ${inv.invoiceNumber}`}
                            title="Duplicate invoice"
                            className="p-2 rounded-lg text-[#5B626D] dark:text-[#8A92A0] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] transition-colors cursor-pointer"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickExport(inv)}
                            aria-label={`Download PDF for ${inv.invoiceNumber}`}
                            title="Download PDF"
                            className="p-2 rounded-lg text-[#5B626D] dark:text-[#8A92A0] hover:text-[#6577F7] hover:bg-[#F1F3F6] dark:hover:bg-[#252A35] transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(inv)}
                            aria-label={`Delete ${inv.invoiceNumber}`}
                            title="Delete invoice"
                            className="p-2 rounded-lg text-[#5B626D] dark:text-[#8A92A0] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Off-screen PDF export node */}
      {exportTarget && (
        <div className="fixed -left-[10000px] top-0 pointer-events-none" aria-hidden="true">
          <InvoiceDocument invoice={exportTarget} innerRef={hiddenExportRef} />
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.invoiceNumber ?? 'invoice'}?`}
        description="This permanently removes the invoice from local browser storage. This action cannot be undone."
        confirmLabel="Delete invoice"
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
