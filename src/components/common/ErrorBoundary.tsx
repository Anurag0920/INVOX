import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level recovery boundary that catches unexpected rendering errors without
 * exposing internal stack traces or erasing saved browser data.
 */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F7F8FA] dark:bg-[#0D0F13] text-[#17191D] dark:text-[#F2F4F8]"
        >
          <div className="max-w-md w-full rounded-2xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-8 text-center shadow-sm">
            <div className="mx-auto w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h1 className="mt-5 text-xl font-bold tracking-tight">Something went wrong</h1>
            <p className="mt-2 text-sm text-[#5B626D] dark:text-[#B4BAC5] leading-relaxed">
              An unexpected error interrupted this view. Your saved invoices in browser storage have
              not been cleared.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Return to home</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
