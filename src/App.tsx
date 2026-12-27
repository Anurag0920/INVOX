import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useInvoiceStore } from './store/invoiceStore';
import { AppShell } from './components/layout/AppShell';
import { ToastViewport } from './components/common/ToastViewport';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LandingPage } from './pages/LandingPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { InvoiceEditorPage } from './pages/InvoiceEditorPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { HistoryPage } from './pages/HistoryPage';
import { BusinessProfilePage } from './pages/BusinessProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ThemeSync() {
  const theme = useInvoiceStore((s) => s.settings.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function LegacyEditorRedirect() {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={id ? `/create/${id}` : '/create'} replace />;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeSync />
      <BrowserRouter>
        <ScrollToTop />
        <ErrorBoundary>
        <Routes>
          <Route
            path="/"
            element={
              <AppShell>
                <LandingPage />
              </AppShell>
            }
          />
          <Route
            path="/templates"
            element={
              <AppShell>
                <TemplatesPage />
              </AppShell>
            }
          />
          <Route
            path="/create"
            element={
              <AppShell hideFooter>
                <InvoiceEditorPage />
              </AppShell>
            }
          />
          <Route
            path="/create/:id"
            element={
              <AppShell hideFooter>
                <InvoiceEditorPage />
              </AppShell>
            }
          />
          <Route
            path="/dashboard"
            element={
              <AppShell>
                <WorkspacePage />
              </AppShell>
            }
          />
          <Route
            path="/invoices"
            element={
              <AppShell>
                <HistoryPage />
              </AppShell>
            }
          />
          <Route
            path="/business-profile"
            element={
              <AppShell>
                <BusinessProfilePage />
              </AppShell>
            }
          />
          <Route
            path="/settings"
            element={
              <AppShell>
                <SettingsPage />
              </AppShell>
            }
          />

          {/* Preserve legacy URLs via clean client-side redirects */}
          <Route path="/workspace" element={<Navigate to="/dashboard" replace />} />
          <Route path="/editor" element={<Navigate to="/create" replace />} />
          <Route path="/editor/:id" element={<LegacyEditorRedirect />} />
          <Route path="/history" element={<Navigate to="/invoices" replace />} />
          <Route path="/profile" element={<Navigate to="/business-profile" replace />} />

          {/* Custom 404 page */}
          <Route
            path="*"
            element={
              <AppShell>
                <NotFoundPage />
              </AppShell>
            }
          />
        </Routes>
        </ErrorBoundary>
        <ToastViewport />
      </BrowserRouter>
    </MotionConfig>
  );
}
