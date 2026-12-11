import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#272730] bg-[#121216] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#A3A3AD] transition hover:bg-[#1B1B22] hover:text-[#F5F5F2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
                  variant === 'danger'
                    ? 'border-red-500/40 bg-red-500/10 text-red-400'
                    : 'border-[#C9A45C]/40 bg-[#C9A45C]/10 text-[#C9A45C]'
                }`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>

              <div className="pr-4">
                <h3 className="font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3A3AD]">{message}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-full border border-[#272730] bg-[#08080A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3AD] transition hover:border-[#F5F5F2]/30 hover:text-[#F5F5F2]"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  variant === 'danger'
                    ? 'bg-red-500 text-white hover:bg-red-400'
                    : 'bg-[#C9A45C] text-[#08080A] hover:bg-[#E2C785]'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
