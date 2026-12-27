import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FilePlus2, Menu, Moon, Sun, X } from 'lucide-react';
import { useInvoiceStore } from '../../store/invoiceStore';

const HEADER_NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/templates', label: 'Templates' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/invoices', label: 'My Invoices' },
  { to: '/business-profile', label: 'Business Profile' },
  { to: '/settings', label: 'Settings' },
] as const;

function isRouteActive(pathname: string, to: string): boolean {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export const SiteHeader = React.memo(function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useInvoiceStore((s) => s.settings.theme);
  const updateSettings = useInvoiceStore((s) => s.updateSettings);

  const toggleTheme = () => {
    updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 h-16 border-b border-[#E8EAED] dark:border-[#252A35] bg-white/95 dark:bg-[#0D0F13]/95">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#17191D] dark:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#1D212B] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="text-lg font-extrabold tracking-[-0.04em] text-[#17191D] dark:text-white whitespace-nowrap shrink-0"
            >
              INVOX
            </Link>
          </div>

          {/* Center: Real Route Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const active = isRouteActive(location.pathname, item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#17191D] dark:text-white'
                      : 'text-[#5B626D] dark:text-[#9CA3AF] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-lg bg-[#F1F3F6] dark:bg-[#1D212B]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Theme toggle + prominent Create Invoice CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-lg text-[#5B626D] dark:text-[#B4BAC5] hover:text-[#17191D] dark:hover:text-white hover:bg-[#F1F3F6] dark:hover:bg-[#1D212B] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('/create')}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 shrink-0" />
              <span>Create Invoice</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#17191D]/45"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-68 max-w-[82vw] bg-white dark:bg-[#12151C] h-full border-r border-[#E8EAED] dark:border-[#252A35] flex flex-col"
            >
              <div className="h-16 px-5 flex items-center justify-between border-b border-[#E8EAED] dark:border-[#252A35]">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-extrabold tracking-[-0.04em] text-[#17191D] dark:text-white"
                >
                  INVOX
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 rounded-lg text-[#5B626D] hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 p-3 flex flex-col gap-1" aria-label="Mobile navigation">
                {HEADER_NAV_ITEMS.map((item) => {
                  const active = isRouteActive(location.pathname, item.to);
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#F1F3F6] dark:bg-[#1D212B] text-[#17191D] dark:text-white font-semibold'
                          : 'text-[#5B626D] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B]'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-[#E8EAED] dark:border-[#252A35]">
                <Link
                  to="/create"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Create Invoice</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
});
