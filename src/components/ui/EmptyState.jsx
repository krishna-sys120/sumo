import Sumo from '../mascot/Sumo'

export default function EmptyState({ expression = 'thinking', title, children, action, className = '' }) {
  return (
    <div className={`flex flex-col items-center px-4 py-10 text-center sm:py-14 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-gradient-to-br from-pink/60 to-lavender/60 blur-2xl" />
        <Sumo expression={expression} size={150} floating />
      </div>
      <h3 className="mt-2 font-display text-xl font-bold text-ink">{title}</h3>
      {children ? (
        <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink/65 dark:text-white/65">{children}</p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
