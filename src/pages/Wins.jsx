import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Sparkles, Trash2, Trophy } from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pill from '../components/ui/Pill'
import EmptyState from '../components/ui/EmptyState'
import FloatingDecor from '../components/decor/FloatingDecor'
import { KEYS, uid } from '../lib/storage'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { winEmojis } from '../lib/content'
import { formatDay, isoDay } from '../lib/date'
import { useToast } from '../context/ToastContext'
import { useSound } from '../context/SoundContext'

const SUGGESTIONS = [
  'got out of bed',
  'drank some water',
  'replied to one message',
  'went outside for 5 minutes',
  'asked for help',
  'ate something',
]

export default function Wins() {
  const [wins, setWins] = useLocalStorage(KEYS.wins, [])
  const [text, setText] = useState('')
  const [emoji, setEmoji] = useState('🌱')
  const [celebrate, setCelebrate] = useState(false)
  const [error, setError] = useState('')
  const { notify } = useToast()
  const { play } = useSound()

  const today = isoDay()
  const grouped = useMemo(() => {
    const sorted = [...wins].sort((a, b) => (b.at || 0) - (a.at || 0))
    return sorted.reduce((acc, win) => {
      const key = win.date || isoDay(new Date(win.at || Date.now()))
      if (!acc[key]) acc[key] = []
      acc[key].push(win)
      return acc
    }, {})
  }, [wins])

  const todayCount = (grouped[today] || []).length
  const weekCount = wins.filter((win) => {
    const date = new Date(win.at || Date.now())
    return Date.now() - date.getTime() < 7 * 24 * 60 * 60 * 1000
  }).length

  const addWin = (value) => {
    const clean = String(value || '').trim()
    if (!clean) {
      setError('Even “breathed today” counts. Give it a few words.')
      return
    }
    setWins((list) => [
      { id: uid(), text: clean.slice(0, 140), emoji, date: isoDay(), at: Date.now() },
      ...list,
    ])
    setText('')
    setError('')
    setCelebrate(true)
    window.setTimeout(() => setCelebrate(false), 2200)
    play('success')
    notify({ tone: 'success', title: 'That counts. It really does.', message: 'Filed under evidence that you are trying.' })
  }

  const removeWin = (id) => {
    setWins((list) => list.filter((win) => win.id !== id))
    play('tap')
    notify({ tone: 'info', title: 'Removed.', message: 'No guilt, no streak lost.' })
  }

  return (
    <div className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
      <FloatingDecor variant="page" />
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Pill icon={Trophy} tone="peach">
              little wins
            </Pill>
            <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl dark:text-white">
              Proof that you&apos;re
              <br className="hidden sm:block" /> still trying.
            </h1>
            <p className="mt-3 max-w-md text-[14.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
              Not achievements. Not productivity. Just small true things that deserve to be noticed
              before your brain deletes them.
            </p>
          </div>
          <div className="relative self-center">
            <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-gradient-to-br from-peach/70 to-pink/60 blur-2xl" />
            <Sumo
              expression={celebrate ? 'excited' : 'happy'}
              size={150}
              floating
              wave={celebrate}
              className="sm:w-[176px] sm:max-w-none"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-2.5">
          {[
            { label: 'today', value: todayCount },
            { label: 'last 7 days', value: weekCount },
            { label: 'all time', value: wins.length },
          ].map((stat) => (
            <Card key={stat.label} className="px-3 py-3 text-center sm:px-4 sm:py-4 dark:bg-white/[0.05]">
              <p className="font-display text-2xl font-extrabold leading-none text-ink sm:text-3xl dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
                {stat.label}
              </p>
            </Card>
          ))}
        </div>

        {/* Add */}
        <Card className="mt-4 dark:bg-white/[0.05]">
          <label htmlFor="win-input" className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/40 dark:text-white/40">
            what went right, even a little?
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="win-input"
              value={text}
              maxLength={140}
              onChange={(event) => {
                setText(event.target.value)
                if (error) setError('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addWin(text)
                }
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'win-error' : undefined}
              placeholder="Took a shower. Sent the email. Opened the curtains."
              className="field flex-1"
            />
            <Button onClick={() => addWin(text)} size="md" icon={Plus} className="justify-center">
              Add a win
            </Button>
          </div>
          <p id="win-error" aria-live="polite" className="mt-1.5 min-h-[1rem] text-[11.5px] font-bold text-[#B1546F] dark:text-[#FFB3C8]">
            {error}
          </p>

          <div className="mt-1 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => addWin(suggestion)}
                className="group inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/50 px-2.5 py-1.5 text-[10.5px] font-bold text-ink/55 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/5 dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Plus size={10} className="opacity-50" />
                {suggestion}
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink/35 dark:text-white/35">
              sticker
            </span>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Choose a sticker">
              {winEmojis.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setEmoji(option)}
                  aria-pressed={emoji === option}
                  aria-label={`Use ${option} as this win's sticker`}
                  className={`grid h-8 w-8 place-items-center rounded-xl text-base transition ${
                    emoji === option
                      ? 'bg-white shadow-sm ring-2 ring-[#C79BD6]/60 dark:bg-white/15'
                      : 'opacity-55 hover:bg-white/60 hover:opacity-100 dark:hover:bg-white/10'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* List */}
        <div className="mt-5">
          {wins.length === 0 ? (
            <Card className="p-0 dark:bg-white/[0.05]">
              <EmptyState
                expression="excited"
                title="The jar is empty. Let's fix that."
                action={
                  <Button size="sm" variant="soft" icon={Sparkles} onClick={() => addWin('opened this page')}>
                    Add “opened this page”
                  </Button>
                }
              >
                That one counts too, by the way. You showed up for yourself today.
              </EmptyState>
            </Card>
          ) : (
            <div className="space-y-4">
              {Object.entries(grouped).map(([date, items]) => (
                <div key={date}>
                  <div className="mb-1.5 flex items-center justify-between px-1">
                    <h2 className="font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-ink/45 dark:text-white/45">
                      {date === today ? 'today' : formatDay(date, { weekday: 'long', day: 'numeric', month: 'short' })}
                    </h2>
                    <span className="text-[10px] font-bold text-ink/30 dark:text-white/30">
                      {items.length} {items.length === 1 ? 'win' : 'wins'}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    <AnimatePresence initial={false}>
                      {items.map((win) => (
                        <motion.li
                          key={win.id}
                          layout
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -14 }}
                          className="group flex items-center gap-3 rounded-3xl border border-white/75 bg-white/70 px-3.5 py-3 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/[0.05]"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-pink/60 to-lavender/60 text-lg dark:from-white/10 dark:to-white/5">
                            {win.emoji || '🌱'}
                          </span>
                          <p className="min-w-0 flex-1 text-[13.5px] font-bold leading-snug text-ink/80 dark:text-white/80">
                            {win.text}
                          </p>
                          <span className="hidden text-[9.5px] font-bold uppercase tracking-wide text-ink/25 sm:block dark:text-white/25">
                            {new Date(win.at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeWin(win.id)}
                            aria-label={`Delete win: ${win.text}`}
                            className="grid h-7 w-7 place-items-center rounded-full text-ink/25 transition hover:bg-[#FBE1E4] hover:text-[#A63E52] dark:text-white/25 dark:hover:bg-white/10"
                          >
                            <Trash2 size={13} />
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-[11px] font-semibold leading-relaxed text-ink/35 dark:text-white/35">
          Saved in this browser only. SUMO does not rank your wins, compare them to anyone else&apos;s,
          or take them away if you miss a day.
        </p>
      </div>
    </div>
  )
}
