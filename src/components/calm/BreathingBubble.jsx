import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'
import { useSound } from '../../context/SoundContext'

const PHASES = [
  { id: 'in', label: 'Breathe in', seconds: 4, scale: 1.18, hint: 'through your nose' },
  { id: 'hold', label: 'Hold softly', seconds: 2, scale: 1.18, hint: 'no clenching' },
  { id: 'out', label: 'Let it out', seconds: 6, scale: 0.8, hint: 'slow, like fogging glass' },
]

export default function BreathingBubble() {
  const [running, setRunning] = useState(false)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [remaining, setRemaining] = useState(PHASES[0].seconds)
  const reduceMotion = useReducedMotion()
  const { play } = useSound()

  const phase = PHASES[phaseIndex]
  const totalSeconds = PHASES.reduce((sum, p) => sum + p.seconds, 0)

  useEffect(() => {
    if (!running) return undefined
    play('breathe')
    const started = Date.now()
    setRemaining(phase.seconds)
    const tick = window.setInterval(() => {
      const left = Math.max(0, Math.ceil(phase.seconds - (Date.now() - started) / 1000))
      setRemaining(left)
    }, 180)
    const next = window.setTimeout(() => {
      setPhaseIndex((index) => {
        const upcoming = (index + 1) % PHASES.length
        if (upcoming === 0) setRounds((r) => r + 1)
        return upcoming
      })
    }, phase.seconds * 1000)
    return () => {
      window.clearInterval(tick)
      window.clearTimeout(next)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, phaseIndex])

  const reset = () => {
    setRunning(false)
    setPhaseIndex(0)
    setRounds(0)
    setRemaining(PHASES[0].seconds)
  }

  const toggle = () => {
    setRunning((value) => {
      if (!value) play('tap')
      return !value
    })
  }

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
      {/* Bubble */}
      <div className="relative grid h-[270px] w-[270px] shrink-0 place-items-center sm:h-[300px] sm:w-[300px]">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink/50 via-lavender/50 to-peach/40 blur-2xl dark:from-[#5B3A5E]/40 dark:via-[#423A68]/40 dark:to-[#5A3A3A]/30" />
        <div className="absolute inset-6 rounded-full border border-white/60 dark:border-white/10" />
        <div className="absolute inset-12 rounded-full border border-dashed border-white/50 dark:border-white/10" />
        <motion.div
          className="breath-orb relative grid h-[190px] w-[190px] place-items-center rounded-full border border-white/80 bg-gradient-to-br from-white/85 via-[#FFE6F1]/90 to-[#E4DCFF]/90 shadow-[0_30px_60px_-30px_rgba(150,100,170,0.7),inset_0_8px_30px_rgba(255,255,255,0.8)] dark:border-white/20 dark:from-[#5B4468]/90 dark:via-[#4B3B62]/90 dark:to-[#3D3559]/90"
          animate={{ scale: reduceMotion ? 1 : running ? phase.scale : 0.95 }}
          transition={{ duration: reduceMotion ? 0 : running ? phase.seconds : 0.8, ease: 'easeInOut' }}
        >
          <span className="absolute left-8 top-8 h-8 w-8 rounded-full bg-white/60 blur-md" />
          <div className="relative text-center" aria-live="polite">
            <p className="font-display text-[17px] font-extrabold leading-snug text-plum dark:text-white">
              {running ? phase.label : 'Ready when you are'}
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold text-plum/80 dark:text-white/85">
              {running ? remaining : '—'}
            </p>
            <p className="mt-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-plum/45 dark:text-white/45">
              {running ? phase.hint : '4 in · 2 hold · 6 out'}
            </p>
          </div>
        </motion.div>
        <div className="absolute inset-x-10 -bottom-1 flex justify-center gap-1.5" aria-hidden="true">
          {PHASES.map((p, index) => (
            <span
              key={p.id}
              className={`h-1 rounded-full transition-all duration-500 ${
                running && index === phaseIndex
                  ? 'w-9 bg-[#B87FAE] dark:bg-[#E7B9DA]'
                  : 'w-4 bg-ink/15 dark:bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls + guidance */}
      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <Button onClick={toggle} size="md" icon={running ? Pause : Play}>
            {running ? 'Pause' : rounds > 0 ? 'Keep breathing' : 'Start breathing'}
          </Button>
          <Button onClick={reset} variant="ghost" size="md" icon={RotateCcw}>
            Reset
          </Button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 sm:justify-start">
          <span className="chip">
            {rounds} {rounds === 1 ? 'round' : 'rounds'} done
          </span>
          <span className="chip">{(rounds * totalSeconds) / 60 >= 1 ? `${Math.round((rounds * totalSeconds) / 60)} min` : `${rounds * totalSeconds}s`} of calm</span>
        </div>

        <ol className="mx-auto mt-4 max-w-sm space-y-2 text-left sm:mx-0">
          {PHASES.map((p, index) => (
            <li
              key={p.id}
              className={`flex items-start gap-2.5 rounded-2xl px-3 py-2 text-[12.5px] font-semibold leading-snug transition ${
                running && index === phaseIndex
                  ? 'bg-white/80 text-ink shadow-sm dark:bg-white/10 dark:text-white'
                  : 'text-ink/50 dark:text-white/50'
              }`}
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink/[0.06] text-[10px] font-extrabold text-ink/60 dark:bg-white/10 dark:text-white/60">
                {p.seconds}
              </span>
              <span>
                <b className="font-bold">{p.label}</b> — {p.hint}
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-[11.5px] font-semibold leading-relaxed text-ink/40 dark:text-white/40">
          A longer exhale than inhale is what tells your body it is safe. If you feel dizzy, stop and
          breathe normally — slower is not always better.
        </p>
      </div>
    </div>
  )
}
