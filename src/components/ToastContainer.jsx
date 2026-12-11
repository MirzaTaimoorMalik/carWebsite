import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';

const variantStyles = {
  success: {
    icon: CheckCircle2,
    border: 'border-[#C9A45C]/50',
    accent: 'text-[#C9A45C]',
  },
  error: {
    icon: AlertCircle,
    border: 'border-red-500/50',
    accent: 'text-red-400',
  },
  info: {
    icon: Info,
    border: 'border-[#272730]',
    accent: 'text-[#E2C785]',
  },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useShowroom();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex flex-col gap-3 sm:inset-x-auto sm:right-5 sm:w-full sm:max-w-sm"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const config = variantStyles[toast.type] || variantStyles.info;
          const Icon = config.icon;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border ${config.border} bg-[#121216]/95 p-4 shadow-2xl backdrop-blur-xl`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.accent}`} />
              <div className="min-w-0 flex-1">
                {toast.title && (
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F2]">
                    {toast.title}
                  </p>
                )}
                {toast.message && (
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A3AD]">{toast.message}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => removeToast(toast.id)}
                className="rounded-full p-1 text-[#A3A3AD] transition hover:bg-[#1B1B22] hover:text-[#F5F5F2]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
