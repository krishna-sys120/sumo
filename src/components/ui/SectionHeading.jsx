export default function SectionHeading({ eyebrow, title, children, align = 'left', className = '' }) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow ? (
        <p className="mb-2 font-hand text-xl text-ink/55 dark:text-white/55">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">{title}</h2>
      {children ? (
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65 dark:text-white/65">{children}</p>
      ) : null}
    </div>
  )
}
