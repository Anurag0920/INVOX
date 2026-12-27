import { Link } from 'react-router-dom';
import { ArrowLeft, FilePlus2 } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
      <div className="text-xs font-mono font-semibold tracking-widest text-[#6577F7] uppercase">
        Error 404
      </div>
      <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-white">
        Page not found.
      </h1>
      <p className="mt-4 text-sm sm:text-base text-[#5B626D] dark:text-[#9CA3AF] max-w-md mx-auto">
        The route you opened does not exist or may have moved. Head back to the studio to continue creating invoices.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] text-sm font-semibold text-[#17191D] dark:text-white hover:bg-[#F7F8FA] dark:hover:bg-[#1D212B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6577F7] hover:bg-[#5263E3] text-white text-sm font-semibold transition-colors"
        >
          <FilePlus2 className="w-4 h-4" />
          <span>Create Invoice</span>
        </Link>
      </div>
    </div>
  );
}
