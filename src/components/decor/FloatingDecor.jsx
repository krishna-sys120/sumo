import { Heart, Star, Sparkles, Cloud, Flower2 } from 'lucide-react'

/**
 * Ambient decorations: floating hearts, stars, clouds and pastel blobs.
 * Purely decorative → hidden from assistive tech and pointer events.
 */
const HERO_ITEMS = [
  { Icon: Heart, top: '6%', left: '2%', size: 26, color: 'text-[#FF9DC0]', animation: 'animate-floaty', delay: '0.4s', opacity: 0.9 },
  { Icon: Star, top: '20%', left: '92%', size: 22, color: 'text-[#F2C46B]', animation: 'animate-twinkle', delay: '1.1s' },
  { Icon: Cloud, top: '0%', left: '68%', size: 54, color: 'text-white/80 dark:text-white/20', animation: 'animate-drift', delay: '0s', fill: true },
  { Icon: Sparkles, top: '64%', left: '-3%', size: 28, color: 'text-[#C7B6F0]', animation: 'animate-twinkle', delay: '0.7s' },
  { Icon: Heart, top: '72%', left: '94%', size: 18, color: 'text-[#FFB7D2]', animation: 'animate-floaty', delay: '1.4s' },
  { Icon: Star, top: '88%', left: '12%', size: 16, color: 'text-[#FFCFA8]', animation: 'animate-twinkle', delay: '0.2s' },
  { Icon: Flower2, top: '38%', left: '86%', size: 24, color: 'text-[#E7B9DA]', animation: 'animate-floaty', delay: '2s' },
  { Icon: Cloud, top: '82%', left: '62%', size: 42, color: 'text-white/60 dark:text-white/10', animation: 'animate-drift', delay: '1.8s', fill: true },
]

const PAGE_ITEMS = [
  { Icon: Heart, top: '8%', left: '4%', size: 18, color: 'text-[#FFB7D2]/80', animation: 'animate-floaty', delay: '0.6s' },
  { Icon: Star, top: '22%', left: '95%', size: 16, color: 'text-[#F2C46B]/80', animation: 'animate-twinkle', delay: '1.2s' },
  { Icon: Sparkles, top: '70%', left: '3%', size: 20, color: 'text-[#C7B6F0]/80', animation: 'animate-twinkle', delay: '0.2s' },
  { Icon: Cloud, top: '46%', left: '88%', size: 40, color: 'text-white/50 dark:text-white/10', animation: 'animate-drift', delay: '0.9s' },
]

export default function FloatingDecor({ variant = 'page', className = '' }) {
  const items = variant === 'hero' ? HERO_ITEMS : PAGE_ITEMS
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden="true">
      {/* Soft blobs */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink/40 blur-3xl dark:bg-[#6B3F60]/25" />
      <div className="absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-lavender/45 blur-3xl dark:bg-[#4A3C79]/25" />
      <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-peach/35 blur-3xl dark:bg-[#6B4638]/20" />

      {items.map(({ Icon, top, left, size, color, animation, delay, fill }, index) => (
        <span
          key={`${top}-${left}-${index}`}
          className={`absolute ${color} ${animation}`}
          style={{ top, left, animationDelay: delay }}
        >
          <Icon size={size} strokeWidth={fill ? 1.4 : 1.8} fill={fill ? 'currentColor' : 'none'} />
        </span>
      ))}
    </div>
  )
}

/** Tiny inline sticker used next to headlines. */
export function Sticker({ children, className = '', rotate = -6 }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-2xl border border-white/80 bg-white/80 px-3 py-1.5 font-hand text-lg text-plum shadow-soft dark:border-white/10 dark:bg-white/10 dark:text-white ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}
