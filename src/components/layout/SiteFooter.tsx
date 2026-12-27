import React from 'react';
import { Link } from 'react-router-dom';

export const SiteFooter = React.memo(function SiteFooter() {
  return (
    <footer className="no-print border-t border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#0D0F13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="text-lg font-extrabold tracking-[-0.04em] text-[#17191D] dark:text-white"
            >
              INVOX
            </Link>
            <p className="mt-2.5 text-xs text-[#777E87] leading-relaxed max-w-[220px]">
              GST invoicing workspace with A4 PDF export and print support.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold text-[#17191D] dark:text-white mb-3">
              Product
            </div>
            <ul className="space-y-2 text-xs text-[#5B626D] dark:text-[#9CA3AF]">
              <li>
                <Link to="/create" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  Create Invoice
                </Link>
              </li>
              <li>
                <Link to="/templates" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  Template Gallery
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold text-[#17191D] dark:text-white mb-3">
              Workspace
            </div>
            <ul className="space-y-2 text-xs text-[#5B626D] dark:text-[#9CA3AF]">
              <li>
                <Link to="/invoices" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  My Invoices
                </Link>
              </li>
              <li>
                <Link to="/business-profile" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  Business Profile
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-[#17191D] dark:hover:text-white transition-colors">
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold text-[#17191D] dark:text-white mb-3">
              Storage
            </div>
            <p className="text-xs text-[#777E87] leading-relaxed">
              Data is stored locally in your browser. Export a JSON backup anytime in Settings.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E8EAED] dark:border-[#252A35] text-xs text-[#777E87]">
          <span>© {new Date().getFullYear()} INVOX. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
});
