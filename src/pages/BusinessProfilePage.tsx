import React, { useRef, useState } from 'react';
import { PenTool, Save, Trash2, Upload } from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { useToastStore } from '../store/toastStore';
import { CURRENCIES, GST_PRESET_RATES, INDIAN_STATES } from '../utils/constants';
import { inferStateFromGstin, isValidGstin } from '../utils/gst';
import { readAndOptimizeImage } from '../utils/image';
import { SignaturePadModal } from '../components/editor/SignaturePadModal';
import type { CurrencyCode } from '../types/invoice';

export function BusinessProfilePage() {
  const businessProfile = useInvoiceStore((s) => s.businessProfile);
  const settings = useInvoiceStore((s) => s.settings);
  const updateBusinessProfile = useInvoiceStore((s) => s.updateBusinessProfile);
  const updateSettings = useInvoiceStore((s) => s.updateSettings);
  const pushToast = useToastStore((s) => s.push);

  const [form, setForm] = useState({ ...businessProfile });
  const [prevProfile, setPrevProfile] = useState(businessProfile);
  const [defaultCurrency, setDefaultCurrency] = useState<CurrencyCode>(settings.defaultCurrency);
  const [prevCurrency, setPrevCurrency] = useState(settings.defaultCurrency);
  const [defaultGstRate, setDefaultGstRate] = useState<number>(settings.defaultGstRate);
  const [prevGstRate, setPrevGstRate] = useState(settings.defaultGstRate);
  const [sigOpen, setSigOpen] = useState(false);

  const logoRef = useRef<HTMLInputElement | null>(null);
  const sigRef = useRef<HTMLInputElement | null>(null);

  if (businessProfile !== prevProfile) {
    setPrevProfile(businessProfile);
    setForm({ ...businessProfile });
  }
  if (settings.defaultCurrency !== prevCurrency) {
    setPrevCurrency(settings.defaultCurrency);
    setDefaultCurrency(settings.defaultCurrency);
  }
  if (settings.defaultGstRate !== prevGstRate) {
    setPrevGstRate(settings.defaultGstRate);
    setDefaultGstRate(settings.defaultGstRate);
  }

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: 'logoDataUrl' | 'signatureDataUrl'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const optimized = await readAndOptimizeImage(file, {
        maxWidth: key === 'logoDataUrl' ? 640 : 520,
        maxHeight: key === 'logoDataUrl' ? 280 : 200,
      });
      setForm((prev) => ({ ...prev, [key]: optimized }));
      pushToast(
        key === 'logoDataUrl'
          ? 'Logo ready — click Save Business Profile to persist'
          : 'Signature ready — click Save Business Profile to persist'
      );
    } catch (err) {
      pushToast(
        err instanceof Error ? err.message : 'Could not load image file.',
        'error'
      );
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessProfile(form);
    updateSettings({ defaultCurrency, defaultGstRate });
    pushToast('Business profile saved');
  };

  const labelCls = 'block text-xs font-semibold text-[#5B626D] dark:text-[#B4BAC5] mb-1.5';
  const inputCls =
    'w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
          Business Profile
        </h1>
        <p className="mt-1 text-sm text-[#5B626D] dark:text-[#8A92A0]">
          Saved details automatically populate every new invoice you create.
        </p>
      </div>

      <form onSubmit={handleSave} className="mt-8 space-y-6">
        <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8EAED] dark:border-[#252A35]">
            <div className="flex items-center gap-4">
              {form.logoDataUrl ? (
                <img
                  src={form.logoDataUrl}
                  alt="Company logo"
                  referrerPolicy="no-referrer"
                  className="h-14 max-w-[160px] object-contain rounded-lg border border-[#E8EAED] bg-white p-1.5"
                />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-[#F1F3F6] dark:bg-[#1D212B] flex items-center justify-center text-sm font-bold text-[#777E87]">
                  {(form.name || 'CO').slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <div className="text-sm font-semibold text-[#17191D] dark:text-white">
                  Company Logo
                </div>
                <div className="text-xs text-[#777E87]">PNG, JPG, or SVG under 2 MB.</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={logoRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleUpload(e, 'logoDataUrl')}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => logoRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload logo</span>
              </button>
              {form.logoDataUrl && (
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, logoDataUrl: null }))}
                  aria-label="Remove logo"
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profile-name" className={labelCls}>Business Name</label>
              <input
                id="profile-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="profile-gstin" className={labelCls}>GSTIN</label>
              <input
                id="profile-gstin"
                type="text"
                value={form.gstin}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  const inferred = inferStateFromGstin(val);
                  setForm({ ...form, gstin: val, state: inferred ?? form.state });
                }}
                placeholder="27AABCM8492K1Z4"
                className={`${inputCls} font-mono uppercase`}
              />
              {!isValidGstin(form.gstin) && (
                <p className="mt-1 text-[11px] text-amber-600">Standard GSTIN has 15 characters.</p>
              )}
            </div>
            <div>
              <label htmlFor="profile-email" className={labelCls}>Email</label>
              <input
                id="profile-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="profile-phone" className={labelCls}>Phone</label>
              <input
                id="profile-phone"
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="profile-address" className={labelCls}>Business Address</label>
              <textarea
                id="profile-address"
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="profile-state" className={labelCls}>Registered State</label>
              <select
                id="profile-state"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className={`${inputCls} cursor-pointer`}
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s.code} value={s.name}>{s.name} ({s.code})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="profile-currency" className={labelCls}>Default Currency</label>
                <select
                  id="profile-currency"
                  value={defaultCurrency}
                  onChange={(e) => setDefaultCurrency(e.target.value as CurrencyCode)}
                  className={`${inputCls} cursor-pointer`}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="profile-gst" className={labelCls}>Default GST %</label>
                <select
                  id="profile-gst"
                  value={defaultGstRate}
                  onChange={(e) => setDefaultGstRate(Number(e.target.value))}
                  className={`${inputCls} font-mono cursor-pointer`}
                >
                  {GST_PRESET_RATES.map((rate) => (
                    <option key={rate} value={rate}>{rate}%</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="profile-bank" className={labelCls}>Bank / Wire Details</label>
              <textarea
                id="profile-bank"
                rows={2}
                value={form.bankDetails || ''}
                onChange={(e) => setForm({ ...form, bankDetails: e.target.value })}
                placeholder="Bank name, branch, account number, IFSC"
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
          </div>
        </div>

        {/* Signature Card */}
        <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#17191D] dark:text-white">
                Authorized Signature
              </h2>
              <p className="text-xs text-[#777E87]">
                Embedded at the bottom right of exported A4 invoices.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSigOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Draw signature</span>
              </button>
              <input
                ref={sigRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleUpload(e, 'signatureDataUrl')}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => sigRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8EAED] dark:border-[#252A35] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload image</span>
              </button>
            </div>
          </div>

          {form.signatureDataUrl && (
            <div className="p-4 rounded-xl bg-white border border-[#E8EAED] flex items-center justify-between">
              <img
                src={form.signatureDataUrl}
                alt="Authorized signature"
                referrerPolicy="no-referrer"
                className="max-h-14 object-contain"
              />
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, signatureDataUrl: null }))}
                className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Business Profile</span>
          </button>
        </div>
      </form>

      <SignaturePadModal
        open={sigOpen}
        onClose={() => setSigOpen(false)}
        onSave={(dataUrl) => {
          setForm((p) => ({ ...p, signatureDataUrl: dataUrl }));
          pushToast('Signature ready — click Save Business Profile to persist');
        }}
      />
    </div>
  );
}
