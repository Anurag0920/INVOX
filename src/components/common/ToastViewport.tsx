import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToastStore } from '../../store/toastStore';

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      className="no-print fixed right-4 bottom-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon =
            toast.tone === 'error'
              ? AlertCircle
              : toast.tone === 'info'
                ? Info
                : CheckCircle2;
          const iconColor =
            toast.tone === 'error'
              ? 'text-red-600 dark:text-red-400'
              : toast.tone === 'info'
                ? 'text-[#6577F7] dark:text-[#8E9BFF]'
                : 'text-emerald-600 dark:text-emerald-400';

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] px-4 py-3 shadow-[0_12px_32px_rgba(23,25,29,0.12)]"
            >
              <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
              <span className="text-sm font-medium text-[#17191D] dark:text-[#F2F4F8] flex-1">
                {toast.message}
              </span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="text-[#777E87] hover:text-[#17191D] dark:hover:text-white transition-colors p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
