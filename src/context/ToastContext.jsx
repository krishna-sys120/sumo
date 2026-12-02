import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Info } from 'lucide-react'

const ToastContext = createContext(null)

const ICONS = {
  success: Check,
  info: Info,
  gentle: Heart,
}

const TONES = {
  success: 'bg-[#DFF5E7] text-[#245B3C] border-[#BCE7CC]',
  info: 'bg-lavender/80 text-plum border-white/60',
  gentle: 'bg-pink/80 text-plum border-white/60',
}
const DARK_TONES = {
  success: 'dark:bg-[#2C4A3A] dark:text-[#D9F6E5] dark:border-[#3C6450]',
  info: 'dark:bg-[#3A2E4B] dark:text-[#F4E9FF] dark:border-white/10',
  gentle: 'dark:bg-[#4A2F42] dark:text-[#FFEAF4] dark:border-white/10',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback(
    (toast) => {
      const id = ++idRef.current
      const item = typeof toast === 'string' ? { title: toast } : toast
      setToasts((list) => [...list.slice(-2), { id, tone: 'info', ...item }])
      window.setTimeout(() => dismiss(id), item.duration ?? 4200)
      return id
    },
    [dismiss],
  )

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-[calc(6.5rem_+_env(safe-area-inset-bottom))] z-[80] flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end md:px-6"
        role="region"
        aria-label="Notifications"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const Icon = ICONS[toast.tone] || Info
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-3xl border px-4 py-3 shadow-lift backdrop-blur-xl ${
                  TONES[toast.tone] || TONES.info
                } ${DARK_TONES[toast.tone] || DARK_TONES.info}`}
                role="status"
                aria-live="polite"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/70 text-plum dark:bg-white/15 dark:text-white">
                  <Icon size={15} strokeWidth={2.6} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold leading-snug">{toast.title}</p>
                  {toast.message ? (
                    <p className="mt-0.5 text-xs font-semibold leading-relaxed opacity-80">{toast.message}</p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="Dismiss notification"
                  className="rounded-full px-1 text-xs font-bold opacity-60 transition hover:opacity-100"
                >
                  ✕
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
