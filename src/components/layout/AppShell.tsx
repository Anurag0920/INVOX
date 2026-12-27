import React from 'react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { PageTransition } from '../animations/PageTransition';

interface AppShellProps {
  children: React.ReactNode;
  hideFooter?: boolean;
}

/**
 * Shared multi-page layout keeping SiteHeader identical on every route
 * with fast GPU-composited transitions and zero duplicate sidebars.
 */
export function AppShell({ children, hideFooter = false }: AppShellProps) {
  const location = useLocation();

  return (
    <div className="print-shell min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#0D0F13] text-[#17191D] dark:text-[#F2F4F8]">
      <SiteHeader />
      <main className="print-main flex-1 min-w-0">
        <PageTransition routeKey={location.pathname}>{children}</PageTransition>
      </main>
      {!hideFooter && <SiteFooter />}
    </div>
  );
}
