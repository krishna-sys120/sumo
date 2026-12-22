import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookHeart,
  Download,
  Heart,
  Home,
  LifeBuoy,
  MessageCircleHeart,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react'
import Sumo, { SumoAvatar } from '../mascot/Sumo'
import SumoWhisper from '../mascot/SumoWhisper'
import FloatingDecor from '../decor/FloatingDecor'
import SafetyModal, { SafetyStrip } from '../safety/SafetyNote'
import { SUMO } from '../../lib/character'
import { useTheme } from '../../context/ThemeContext'
import { useSound } from '../../context/SoundContext'

export const NAV_ITEMS = [
  { to: '/', label: 'Home', short: 'Home', icon: Home, end: true },
  { to: '/talk', label: `Talk to ${SUMO.name}`, short: SUMO.name, icon: MessageCircleHeart },
  { to: '/calm', label: 'Calm Corner', short: 'Calm', icon: Wind },
  { to: '/diary', label: 'My Diary', short: 'Diary', icon: BookHeart },
  { to: '/wins', label: 'Little Wins', short: 'Wins', icon: Sparkles },
]

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="group grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/60 text-plum shadow-sm transition hover:-translate-y-0.5 hover:bg-white/90 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
    >
      <motion.span key={isDark ? 'moon' : 'sun'} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
        {isDark ? <Moon size={17} /> : <Sun size={17} />}
      </motion.span>
    </button>
  )
}

function SoundToggle() {
  const { enabled, toggleSound, play } = useSound()
  return (
    <button
      type="button"
      onClick={() => {
        toggleSound()
        if (!enabled) window.setTimeout(() => play('pop'), 60)
      }}
      aria-label={enabled ? 'Turn interface sounds off' : 'Turn interface sounds on'}
      aria-pressed={enabled}
      title={enabled ? 'Sounds on' : 'Sounds off'}
      className={`group grid h-10 w-10 place-items-center rounded-full border shadow-sm transition hover:-translate-y-0.5 ${
        enabled
          ? 'border-white/80 bg-pink/80 text-plum dark:border-white/20 dark:bg-[#7A5478] dark:text-white'
          : 'border-white/70 bg-white/60 text-plum/60 hover:bg-white/90 dark:border-white/15 dark:bg-white/10 dark:text-white/60'
      }`}
    >
      {enabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
    </button>
  )
}

function Brand() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${SUMO.appName} home`}>
      <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <SumoAvatar expression="happy" size={44} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[26px] font-extrabold tracking-tight text-ink dark:text-white">
          {SUMO.appName.toLowerCase()}
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FF9DC0] align-super" />
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40 dark:text-white/40">
          {SUMO.tagline}
        </span>
      </span>
    </Link>
  )
}

export default function AppShell({ children }) {
  const location = useLocation()
  const { pathname } = location
  const [safetyOpen, setSafetyOpen] = useState(false)

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'auto' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, location.hash])

  const immersive = pathname === '/talk'

  return (
    <div className="relative flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-2xl focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-white/40 bg-[var(--nav-bg)] backdrop-blur-xl dark:border-white/[0.06]">
        <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Brand />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-bold transition ${
                    isActive
                      ? 'text-plum dark:text-white'
                      : 'text-ink/55 hover:bg-white/50 hover:text-ink dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full border border-white/80 bg-white/80 shadow-sm dark:border-white/15 dark:bg-white/15"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="flex items-center gap-1.5">
                      <item.icon size={14.5} strokeWidth={2.3} aria-hidden="true" />
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <SoundToggle />
              <ThemeToggle />
            </div>
            <Link
              to="/talk"
              className="hidden items-center gap-1.5 rounded-full border border-white/80 bg-gradient-to-br from-pink to-lavender px-4 py-2.5 font-display text-[13px] font-bold text-plum shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:flex dark:border-white/20 dark:from-[#8A5F86] dark:to-[#5E4A86] dark:text-white"
            >
              <Heart size={14} strokeWidth={2.6} fill="currentColor" />
              Talk to {SUMO.name}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className={`relative flex-1 ${immersive ? '' : 'pb-8'}`}>
        {children}
      </main>

      {!immersive ? (
        <footer className="relative mt-10 overflow-hidden border-t border-white/50 bg-white/30 pb-24 pt-10 backdrop-blur-md sm:pb-10 dark:border-white/[0.06] dark:bg-white/[0.02]">
          <FloatingDecor variant="page" />
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <SumoAvatar expression="comforting" size={38} />
                <span className="font-display text-xl font-extrabold text-ink dark:text-white">sumo</span>
              </div>
              <p className="mt-3 max-w-sm text-[13.5px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
                A pocket-sized companion for heavy feelings. No accounts, no ads, no diagnoses — just a
                soft place to land, and a girl with slightly too-big glasses.
              </p>
            </div>
            <div>
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
                Wander
              </p>
              <ul className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[13.5px] font-bold text-ink/60 transition hover:text-ink dark:text-white/60 dark:hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/download"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-ink/60 transition hover:text-ink dark:text-white/60 dark:hover:text-white"
                  >
                    <Download size={13} />
                    Get the app
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
                Take care
              </p>
              <p className="text-[13px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
                Everything you write stays in this browser. That means it is private from us — and also
                not backed up.
              </p>
              <button
                type="button"
                onClick={() => setSafetyOpen(true)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[12px] font-extrabold text-ink/70 transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white/75"
              >
                <LifeBuoy size={13} />
                Crisis support
              </button>
            </div>
          </div>
          <div className="mx-auto mt-8 w-full max-w-6xl px-5 sm:px-8">
            <SafetyStrip onOpen={() => setSafetyOpen(true)} />
            <p className="mt-3 text-center text-[11px] font-semibold text-ink/35 dark:text-white/30">
              Made with softness. © {new Date().getFullYear()} SUMO
            </p>
          </div>
        </footer>
      ) : null}

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile navigation"
        className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-white/60 bg-[var(--nav-bg)] px-2 pb-1.5 pt-1.5 backdrop-blur-xl md:hidden dark:border-white/10"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-between">
          {NAV_ITEMS.map((item) => (
            <li key={item.to} className="flex-1">
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative flex flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-extrabold transition ${
                    isActive ? 'text-plum dark:text-white' : 'text-ink/45 hover:text-ink/70 dark:text-white/45'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-2xl transition ${
                        isActive
                          ? 'bg-gradient-to-br from-pink to-lavender text-plum shadow-sm dark:from-[#7A5478] dark:to-[#5E4A86] dark:text-white'
                          : 'bg-transparent'
                      }`}
                    >
                      <item.icon size={16} strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    {item.short}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <SumoWhisper />
      <SafetyModal open={safetyOpen} onClose={() => setSafetyOpen(false)} />
    </div>
  )
}

/** Reusable little row of Sumo + speech, used on several pages. */
export function SumoHello({ expression = 'happy', size = 120, children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Sumo expression={expression} size={size} />
      <div className="rounded-3xl rounded-bl-md border border-white/80 bg-white/85 px-4 py-3 text-sm font-semibold leading-relaxed text-plum shadow-soft dark:border-white/10 dark:bg-[#3A2D46] dark:text-[#FCEFF8]">
        {children}
      </div>
    </div>
  )
}
