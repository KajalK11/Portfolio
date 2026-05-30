import { motion, AnimatePresence } from "framer-motion";
import { HiCheckCircle, HiExclamationCircle, HiX } from "react-icons/hi";

const styles = {
  success: {
    icon: HiCheckCircle,
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  error: {
    icon: HiExclamationCircle,
    className: "border-red-500/30 bg-red-500/10 text-red-300",
  },
  info: {
    icon: HiExclamationCircle,
    className: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  },
};

export default function FormNotification({ type = "info", message, onDismiss }) {
  const config = styles[type] ?? styles.info;
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="alert"
          aria-live="polite"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${config.className}`}
        >
          <Icon className="mt-0.5 shrink-0" size={20} aria-hidden />
          <p className="flex-1 leading-relaxed">{message}</p>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="shrink-0 rounded p-1 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <HiX size={16} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
