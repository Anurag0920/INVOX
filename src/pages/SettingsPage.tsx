import React, { useRef, useState } from 'react';
import { Download, Moon, Save, Sun, Trash2, Upload } from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { CURRENCIES, GST_PRESET_RATES } from '../utils/constants';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { MAX_BACKUP_BYTES } from '../utils/validation';
import type { CurrencyCode } from '../types/invoice';

export function SettingsPage() {
  const settings = useInvoiceStore((s) => s.settings);
  const invoices = useInvoiceStore((s) => s.invoices);
  const updateSettings = useInvoiceStore((s) => s.updateSettings);
  const exportAllData = useInvoiceStore((s) => s.exportAllData);
  const importAllData = useInvoiceStore((s) => s.importAllData);
  const clearAllData = useInvoiceStore((s) => s.clearAllData);
  const pushToast = useToastStore((s) => s.push);

  const [form, setForm] = useState({ ...settings });
  const [prevSettings, setPrevSettings] = useState(settings);
  const [confirmClear, setConfirmClear] = useState(false);
  const importRef = useRef<HTMLInputElement | null>(null);

  if (settings !== prevSettings) {
    setPrevSettings(settings);
    setForm({ ...settings });
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const { theme: _ignoredTheme, ...defaultsPatch } = form;
    updateSettings(defaultsPatch);
    pushToast('Preferences saved');
  };

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `INVOX-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    pushToast('Exported JSON backup');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    if (
      file.type &&
      file.type !== 'application/json' &&
      !lowerName.endsWith('.json')
    ) {
      pushToast('Please select a valid .json backup file.', 'error');
      return;
    }

    if (file.size > MAX_BACKUP_BYTES) {
      pushToast('Backup file must be smaller than 5 MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = importAllData(typeof reader.result === 'string' ? reader.result : '');
      if (result.ok) {
        pushToast(`Restored ${result.count} invoices from backup`);
      } else {
        pushToast(result.error || 'Import failed', 'error');
      }
    };
    reader.onerror = () => {
      pushToast('Could not read the selected backup file.', 'error');
    };
    reader.readAsText(file);
  };

  const labelCls = 'block text-xs font-semibold text-[#5B626D] dark:text-[#B4BAC5] mb-1.5';
  const inputCls =
    'w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#5B626D] dark:text-[#8A92A0]">
          Configure defaults, theme appearance, and local JSON backups.
        </p>
      </div>

      {/* Appearance */}
      <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#17191D] dark:text-white">Appearance</h2>
          <p className="text-xs text-[#777E87] mt-0.5">
            Choose your preferred interface theme. Exported PDFs always use a white print surface.
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F1F3F6] dark:bg-[#1D212B] shrink-0">
          <button
            type="button"
            onClick={() => {
              setForm((p) => ({ ...p, theme: 'light' }));
              updateSettings({ theme: 'light' });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              settings.theme === 'light'
                ? 'bg-white text-[#17191D] shadow-sm'
                : 'text-[#5B626D] dark:text-[#8A92A0]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setForm((p) => ({ ...p, theme: 'dark' }));
              updateSettings({ theme: 'dark' });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              settings.theme === 'dark'
                ? 'bg-[#15181F] text-white shadow-sm'
                : 'text-[#5B626D] dark:text-[#8A92A0]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      {/* Invoicing Defaults */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-6 space-y-5"
      >
        <h2 className="text-base font-bold text-[#17191D] dark:text-white">Invoice Defaults</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-currency" className={labelCls}>Default Currency</label>
            <select
              id="set-currency"
              value={form.defaultCurrency}
              onChange={(e) =>
                setForm({ ...form, defaultCurrency: e.target.value as CurrencyCode })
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
          <div>
            <label htmlFor="set-gst" className={labelCls}>Default GST Percentage</label>
            <select
              id="set-gst"
              value={form.defaultGstRate}
              onChange={(e) => setForm({ ...form, defaultGstRate: Number(e.target.value) })}
              className={`${inputCls} font-mono cursor-pointer`}
            >
              {GST_PRESET_RATES.map((rate) => (
                <option key={rate} value={rate}>{rate}%</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="set-prefix" className={labelCls}>Invoice Number Prefix</label>
            <input
              id="set-prefix"
              type="text"
              maxLength={24}
              value={form.invoicePrefix}
              onChange={(e) => setForm({ ...form, invoicePrefix: e.target.value.toUpperCase() })}
              className={`${inputCls} font-mono uppercase`}
            />
          </div>
          <div>
            <label htmlFor="set-days" className={labelCls}>Default Payment Terms (Days)</label>
            <input
              id="set-days"
              type="number"
              min="0"
              max="365"
              value={form.defaultPaymentTermsDays}
              onChange={(e) =>
                setForm({
                  ...form,
                  defaultPaymentTermsDays: Math.min(365, Math.max(0, Number(e.target.value) || 0)),
                })
              }
              className={`${inputCls} font-mono tabular-nums`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="set-notes" className={labelCls}>Default Invoice Notes</label>
            <textarea
              id="set-notes"
              rows={2}
              value={form.defaultNotesText}
              onChange={(e) => setForm({ ...form, defaultNotesText: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="set-terms" className={labelCls}>Default Payment Terms Text</label>
            <textarea
              id="set-terms"
              rows={2}
              value={form.defaultTermsText}
              onChange={(e) => setForm({ ...form, defaultTermsText: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save preferences</span>
          </button>
        </div>
      </form>

      {/* Data Backup & Reset */}
      <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#17191D] dark:text-white">
            Local Data & Backup
          </h2>
          <p className="text-xs text-[#777E87] mt-0.5">
            Currently storing {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'} in localStorage.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export JSON backup</span>
          </button>

          <input
            ref={importRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Import JSON backup</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear local data</span>
          </button>
        </div>
      </div>

      <ConfirmModal
        open={confirmClear}
        title="Clear all local data?"
        description="This deletes all saved invoices and resets your business profile and settings on this browser."
        confirmLabel="Clear all data"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearAllData();
          setConfirmClear(false);
          pushToast('All local data cleared', 'info');
        }}
      />
    </div>
  );
}
