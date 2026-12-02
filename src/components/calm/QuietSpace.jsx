import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Moon, X } from 'lucide-react'
import Sumo from '../mascot/Sumo'

export default function QuietSpace({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[95] overflow-hidden bg-[#221B2C]"
          role="dialog"
          aria-modal="true"
          aria-label="Quiet space"
        >
          {/* calm gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#5B4370_0%,#33283F_45%,#1D1727_100%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-60">
            {[
              ['12%', '18%', 3, '0s'],
              ['24%', '9%', 2, '1.4s'],
              ['68%', '14%', 2.5, '0.6s'],
              ['82%', '30%', 2, '2.1s'],
              ['40%', '26%', 1.8, '1.1s'],
              ['55%', '8%', 2.2, '2.8s'],
              ['88%', '12%', 1.6, '0.2s'],
              ['8%', '42%', 2, '1.8s'],
              ['92%', '52%', 2.4, '0.9s'],
            ].map(([left, top, size, delay], index) => (
              <span
                key={index}
                className="absolute animate-twinkle rounded-full bg-white"
                style={{ left, top, width: `${size * 2}px`, height: `${size * 2}px`, animationDelay: delay, opacity: 0.5 }}
              />
            ))}
          </div>
          <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7A5F92]/20 blur-[80px]" />

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/50">
              <Moon size={11} /> quiet space
            </span>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 1 }}
              className="flex flex-col items-center"
            >
              <Sumo expression="sleepy" size={170} className="opacity-90" title="Sumo resting quietly" />
              <p className="mt-2 max-w-sm font-display text-2xl font-bold leading-snug text-white/85 sm:text-3xl">
                Nothing is required of you right now.
              </p>
              <p className="mt-3 max-w-xs text-[13px] font-semibold leading-relaxed text-white/45">
                No prompts, no streaks, no better version of yourself to become in the next five
                minutes. Just breathe, and stay as long as you like.
              </p>
            </motion.div>

            <div className="mt-10 flex flex-col items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-white/70" />
              </span>
              <p className="font-hand text-xl text-white/35">in… and out…</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[11.5px] font-extrabold text-white/70 backdrop-blur transition hover:bg-white/20 hover:text-white"
          >
            <X size={13} /> Leave quietly
          </button>
          <p className="absolute inset-x-0 bottom-5 z-10 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
            press esc to come back
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
