import { motion } from 'framer-motion'

/** Tiny floating info card used on the landing hero. */
export function GlassNote({ icon: Icon, eyebrow, children, className = '', delay = 0, rotate = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: rotate - 3 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ delay, type: 'spring', stiffness: 160, damping: 20 }}
      className={`glass w-max max-w-[15rem] rounded-3xl px-4 py-3 text-left ${className}`}
    >
      <div className="flex items-start gap-2.5">
        {Icon ? (
          <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/80 text-plum dark:bg-white/15 dark:text-white">
            <Icon size={14} strokeWidth={2.4} />
          </span>
        ) : null}
        <div>
          {eyebrow ? (
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/45 dark:text-white/50">
              {eyebrow}
            </p>
          ) : null}
          <p className="font-display text-[13px] font-semibold leading-snug text-ink/85 dark:text-white/85">
            {children}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default GlassNote
