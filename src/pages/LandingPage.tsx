import { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  FileText,
  Layers,
  Printer,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { MagneticButton, TiltCard } from '../components/animations/TiltCard';
import { TemplateMiniPreview } from '../components/templates/TemplateMiniPreview';
import { useInvoiceStore } from '../store/invoiceStore';
import { TEMPLATES } from '../utils/constants';
import type { TemplateId } from '../types/invoice';

const FEATURED_TEMPLATES = TEMPLATES.slice(0, 3);

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose a template',
    description: 'Select from 16 A4 invoice layouts.',
    icon: Layers,
  },
  {
    step: '02',
    title: 'Add items & GST details',
    description:
      'Enter client details, HSN/SAC codes, discounts, and shipping. GST splits calculate automatically.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Download or print',
    description: 'Export an A4 PDF named INVOX-[NUMBER].pdf or print directly from your browser.',
    icon: Download,
  },
] as const;

export function LandingPage() {
  const navigate = useNavigate();

  const businessName = useInvoiceStore((s) => s.businessProfile.name);
  const setActiveTemplateForNew = useInvoiceStore((s) => s.setActiveTemplateForNew);

  const [heroTemplateId, setHeroTemplateId] = useState<TemplateId>('minimal-pro');

  const handleUseTemplate = useCallback(
    (id: TemplateId) => {
      setActiveTemplateForNew(id);
      void navigate(`/create?template=${id}`);
    },
    [setActiveTemplateForNew, navigate]
  );

  const heroSwitchTemplates = useMemo(() => TEMPLATES.slice(0, 4), []);

  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 overflow-x-clip">
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-75 dark:opacity-35"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 72% 30%, rgba(101,119,247,0.16), transparent 46%), radial-gradient(circle at 20% 20%, rgba(196,204,224,0.34), transparent 42%)',
          }}
        />

        {/* Lightweight static SVG architectural backdrop (0 KB 3D JS, 0 WebGL overhead, instant paint) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 640"
          fill="none"
          className="pointer-events-none hidden lg:block absolute inset-0 z-0 w-full h-full opacity-90 dark:opacity-40"
          preserveAspectRatio="xMaxYMid slice"
        >
          <defs>
            <linearGradient id="invox-silver-slab" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#E9EDF5" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D7DFEE" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="invox-orbit-indigo" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6577F7" stopOpacity="0" />
              <stop offset="45%" stopColor="#6577F7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B98FA" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <g transform="translate(880, 320)">
            <ellipse
              cx="0"
              cy="0"
              rx="370"
              ry="130"
              transform="rotate(-14)"
              stroke="url(#invox-orbit-indigo)"
              strokeWidth="1.8"
            />
            <ellipse
              cx="0"
              cy="12"
              rx="435"
              ry="158"
              transform="rotate(11)"
              stroke="#B8C1D1"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <rect
              x="-245"
              y="-150"
              width="210"
              height="290"
              rx="18"
              transform="rotate(-9)"
              fill="url(#invox-silver-slab)"
              stroke="#D8DFEC"
              strokeWidth="1.5"
            />
            <circle cx="-300" cy="48" r="5" fill="#C4CCD9" />
            <circle cx="-210" cy="-190" r="3.5" fill="#9AA6F8" fillOpacity="0.6" />
            <circle cx="245" cy="-125" r="4.5" fill="#C4CCD9" />
            <circle cx="210" cy="145" r="5.5" fill="#8B98FA" fillOpacity="0.45" />
            <circle cx="-90" cy="200" r="4" fill="#BFC7D5" />
          </g>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <h1
              className="text-balance font-bold tracking-[-0.04em] leading-[1.05] text-[#17191D] dark:text-white"
              style={{ fontSize: 'clamp(2.45rem, 4.8vw, 3.85rem)' }}
            >
              Create invoices.
            </h1>

            <p className="mt-4 text-base sm:text-[17px] text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed max-w-lg">
              Build GST invoices with live A4 preview, 16 templates, automatic CGST/SGST and IGST
              calculations, and PDF export.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => navigate('/create')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(101,119,247,0.28)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Create Your First Invoice</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <Link
                to="/templates"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#D6DAE0] dark:border-[#2E3442] bg-white dark:bg-[#15181F] hover:border-[#6577F7]/50 text-[#17191D] dark:text-[#F2F4F8] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Explore Templates
              </Link>
            </div>
          </div>

          {/* Right Instant CSS Invoice Preview Mockup */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[410px] flex flex-col items-center">
              <div className="relative w-full max-w-[360px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-0 -translate-x-3 translate-y-2 rounded-xl border border-[#E2E6EE] dark:border-[#252A35] bg-gradient-to-br from-white/95 to-[#EEF1F8]/90 dark:from-[#171A22]/85 dark:to-[#111319]/85 shadow-[0_18px_40px_rgba(23,25,29,0.08)] -rotate-3"
                />
                <div className="relative z-10">
                  <TiltCard intensity={6}>
                    <div className="rounded-xl overflow-hidden shadow-[0_22px_52px_rgba(23,25,29,0.14)] border border-[#E8EAED] dark:border-[#252A35] bg-white">
                      <TemplateMiniPreview
                        templateId={heroTemplateId}
                        businessName={businessName}
                      />
                    </div>
                  </TiltCard>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-center gap-1 flex-wrap sm:flex-nowrap">
                {heroSwitchTemplates.map((t) => {
                  const active = heroTemplateId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setHeroTemplateId(t.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#17191D] dark:bg-white text-white dark:text-[#17191D]'
                          : 'text-[#5B626D] dark:text-[#8A92A0] hover:text-[#17191D] dark:hover:text-white'
                      }`}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits & Feature Highlights */}
      <section className="py-20 border-t border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#12151C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white text-balance">
              Features
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#15181F] p-8 flex flex-col justify-between">
              <div>
                <Sparkles className="w-5 h-5 text-[#6577F7] mb-5" />
                <h3 className="text-xl font-bold tracking-tight text-[#17191D] dark:text-white">
                  Automatic Indian GST Calculations
                </h3>
                <p className="mt-2.5 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed max-w-xl">
                  Automatically switches between CGST + SGST and IGST based on Place of Supply,
                  with line-item discounts, shipping, custom GST rates, and amount in words.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#E8EAED] dark:border-[#252A35]">
                <div>
                  <div className="text-xs text-[#777E87]">Taxable Value</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold">₹10,000.00</div>
                </div>
                <div>
                  <div className="text-xs text-[#777E87]">CGST 9% + SGST 9%</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold">₹900 + ₹900</div>
                </div>
                <div>
                  <div className="text-xs text-[#777E87]">Grand Total</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#6577F7]">
                    ₹11,800.00
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#15181F] p-8 flex flex-col justify-between">
              <div>
                <Printer className="w-5 h-5 text-[#6577F7] mb-5" />
                <h3 className="text-xl font-bold tracking-tight text-[#17191D] dark:text-white">
                  A4 PDF Export &amp; Print
                </h3>
                <p className="mt-2.5 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
                  Download A4 PDFs named <span className="font-mono text-xs">INVOX-[NUMBER].pdf</span> or print
                  directly from the editor.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#E8EAED] dark:border-[#252A35] text-xs text-[#777E87]">
                Includes logo, HSN/SAC codes, bank details, and signature.
              </div>
            </div>

            <div className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#15181F] p-8">
              <Zap className="w-5 h-5 text-[#6577F7] mb-5" />
              <h3 className="text-xl font-bold tracking-tight text-[#17191D] dark:text-white">
                Connected Workspace
              </h3>
              <p className="mt-2.5 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
                Move between the template gallery, invoice editor, invoice history, and business
                profile.
              </p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#15181F] p-8">
              <ShieldCheck className="w-5 h-5 text-[#6577F7] mb-5" />
              <h3 className="text-xl font-bold tracking-tight text-[#17191D] dark:text-white">
                Local Storage &amp; Backup
              </h3>
              <p className="mt-2.5 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed max-w-2xl">
                Invoices, business details, and settings are saved locally with JSON export and
                import.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 3 Simple Steps */}
      <section className="py-20 border-t border-[#E8EAED] dark:border-[#252A35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
              How it works
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#6577F7]">
                      STEP {item.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#777E87]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#17191D] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Templates (Curated 3) */}
      <section className="py-20 border-t border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#12151C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
                Featured templates
              </h2>
              <p className="mt-2 text-[#5B626D] dark:text-[#9CA3AF]">
                Switch templates anytime while keeping your invoice details.
              </p>
            </div>
            <Link
              to="/templates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6577F7] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Templates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {FEATURED_TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                className="group flex flex-col rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#15181F] overflow-hidden hover:border-[#6577F7]/50 transition-colors duration-200"
              >
                <div className="p-4 bg-[#EEF0F4] dark:bg-[#1D212B] border-b border-[#E8EAED] dark:border-[#252A35]">
                  <div className="rounded-md overflow-hidden shadow-sm bg-white transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                    <TemplateMiniPreview templateId={tpl.id} businessName={businessName} />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#777E87]">
                      {tpl.index} · {tpl.category}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#17191D] dark:text-white">
                      {tpl.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
                      {tpl.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUseTemplate(tpl.id)}
                    className="w-full py-2.5 px-4 rounded-lg border border-[#D6DAE0] dark:border-[#252A35] bg-white dark:bg-[#12151C] text-xs font-semibold text-[#17191D] dark:text-white hover:bg-[#17191D] hover:text-white dark:hover:bg-[#6577F7] transition-colors cursor-pointer"
                  >
                    Use {tpl.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-[#E8EAED] dark:border-[#252A35]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white text-balance">
            Start a new invoice
          </h2>
          <p className="mt-3 text-[#5B626D] dark:text-[#9CA3AF] max-w-xl mx-auto">
            Add your business details once to reuse them on every invoice.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Create Your First Invoice</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/templates"
              className="px-6 py-3.5 rounded-xl border border-[#E8EAED] dark:border-[#252A35] text-sm font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors whitespace-nowrap"
            >
              Explore Templates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
