export default function Card({
  as: Comp = 'div',
  className = '',
  hover = false,
  padded = true,
  children,
  ...rest
}) {
  return (
    <Comp
      className={[
        'relative overflow-hidden rounded-4xl border border-white/70 bg-white/65 shadow-soft backdrop-blur-xl',
        'dark:border-white/10 dark:bg-white/[0.055]',
        padded ? 'p-6 sm:p-7' : '',
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-white/90 dark:hover:border-white/20'
          : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function CardTitle({ children, className = '' }) {
  return <h3 className={`font-display text-lg font-bold text-ink ${className}`}>{children}</h3>
}
