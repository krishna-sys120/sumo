export default function Pill({ children, icon: Icon, tone = 'glass', className = '' }) {
  const tones = {
    glass: 'bg-white/60 text-ink/75 border-white/80 dark:bg-white/10 dark:text-white/85 dark:border-white/15',
    pink: 'bg-pink/70 text-plum border-white/70 dark:bg-[#5A3548] dark:text-[#FFD9E9] dark:border-white/10',
    lavender:
      'bg-lavender/80 text-plum border-white/70 dark:bg-[#413661] dark:text-[#E7DFFF] dark:border-white/10',
    peach: 'bg-peach/70 text-plum border-white/70 dark:bg-[#55372F] dark:text-[#FFDCCB] dark:border-white/10',
    plum: 'bg-plum text-white/95 border-plum/40 dark:bg-white/15 dark:text-white dark:border-white/20',
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-sm backdrop-blur ${
        tones[tone] || tones.glass
      } ${className}`}
    >
      {Icon ? <Icon size={13} strokeWidth={2.6} aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
