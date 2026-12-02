import { Link } from 'react-router-dom'
import { useSound } from '../../context/SoundContext'

const VARIANTS = {
  primary:
    'bg-gradient-to-br from-[#FFC9DE] via-[#FFD6E7] to-[#DCD6FF] text-plum shadow-[0_16px_36px_-14px_rgba(180,110,160,0.75)] hover:shadow-[0_22px_46px_-14px_rgba(180,110,160,0.85)] border border-white/70 dark:border-white/20 dark:from-[#8A5F86] dark:via-[#7A5680] dark:to-[#5E4A86] dark:text-white',
  soft: 'bg-white/70 text-plum border border-white/80 shadow-soft backdrop-blur-xl hover:bg-white/90 dark:bg-white/10 dark:text-white dark:border-white/15 dark:hover:bg-white/[0.16]',
  outline:
    'border-2 border-plum/15 bg-transparent text-ink hover:border-plum/35 hover:bg-white/40 dark:border-white/20 dark:hover:bg-white/10',
  ghost: 'bg-transparent text-ink/75 hover:bg-ink/[0.06] hover:text-ink dark:hover:bg-white/10',
  danger: 'bg-[#FBE1E4] text-[#8E2C3E] border border-[#F3C3CA] hover:bg-[#F8D3D8] dark:bg-[#4A2A33] dark:text-[#FFD9DF] dark:border-[#6B3C46]',
}

const SIZES = {
  sm: 'px-4 py-2 text-[13px] gap-1.5 rounded-2xl',
  md: 'px-6 py-3.5 text-[15px] gap-2 rounded-3xl',
  lg: 'px-7 py-4 text-base gap-2.5 rounded-full',
  icon: 'h-10 w-10 rounded-full justify-center',
}

export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  icon: Icon,
  iconRight: IconRight,
  onClick,
  disabled,
  type = 'button',
  ...rest
}) {
  const { play } = useSound()
  const Comp = as || (to ? Link : href ? 'a' : 'button')

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault()
      return
    }
    play('tap')
    onClick?.(event)
  }

  const classes = [
    'group relative inline-flex select-none items-center font-display font-semibold tracking-tight',
    'transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-out',
    'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.975]',
    'disabled:pointer-events-none disabled:opacity-50',
    SIZES[size] || SIZES.md,
    VARIANTS[variant] || VARIANTS.primary,
    className,
  ].join(' ')

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
      </span>
      {Icon ? <Icon size={size === 'sm' ? 15 : 18} strokeWidth={2.4} className="relative" aria-hidden="true" /> : null}
      <span className="relative">{children}</span>
      {IconRight ? (
        <IconRight
          size={size === 'sm' ? 15 : 18}
          strokeWidth={2.4}
          className="relative transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (Comp === Link) {
    return (
      <Link to={to} className={classes} onClick={handleClick} {...rest}>
        {inner}
      </Link>
    )
  }
  if (Comp === 'a') {
    return (
      <a href={href} className={classes} onClick={handleClick} {...rest}>
        {inner}
      </a>
    )
  }
  return (
    <Comp type={type} className={classes} onClick={handleClick} disabled={disabled} {...rest}>
      {inner}
    </Comp>
  )
}
