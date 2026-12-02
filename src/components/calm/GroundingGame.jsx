import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Plus, RotateCcw, X } from 'lucide-react'
import Sumo from '../mascot/Sumo'
import Button from '../ui/Button'
import { groundingSteps } from '../../lib/content'
import { useToast } from '../../context/ToastContext'
import { useSound } from '../../context/SoundContext'

export default function GroundingGame() {
  const [stepIndex, setStepIndex] = useState(0)
  const [items, setItems] = useState(() => groundingSteps.map(() => []))
  const [draft, setDraft] = useState('')
  const [done, setDone] = useState(false)
  const { notify } = useToast()
  const { play } = useSound()

  const step = groundingSteps[stepIndex]
  const current = items[stepIndex]
  const complete = current.length >= step.n

  const add = () => {
    const value = draft.trim()
    if (!value) {
      notify({ tone: 'gentle', title: 'Even one word works.', message: 'Type anything you notice, then add it.' })
      return
    }
    if (complete) return
    setItems((list) => list.map((entry, index) => (index === stepIndex ? [...entry, value] : entry)))
    setDraft('')
    play('pop')
  }

  const removeItem = (index) => {
    setItems((list) =>
      list.map((entry, i) => (i === stepIndex ? entry.filter((_, idx) => idx !== index) : entry)),
    )
  }

  const next = () => {
    if (!complete) {
      notify({ tone: 'gentle', title: `Just ${step.n - current.length} more to go.`, message: 'Nothing has to be poetic. “Chair” is a valid thing you can feel.' })
      return
    }
    play('tap')
    if (stepIndex === groundingSteps.length - 1) {
      setDone(true)
      play('success')
      return
    }
    setStepIndex((index) => index + 1)
    setDraft('')
  }

  const reset = () => {
    setItems(groundingSteps.map(() => []))
    setStepIndex(0)
    setDraft('')
    setDone(false)
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center sm:flex-row sm:text-left">
        <Sumo expression="happy" size={170} floating className="shrink-0" />
        <div>
          <p className="font-hand text-2xl text-ink/50 dark:text-white/55">five senses, all accounted for</p>
          <h3 className="mt-1 font-display text-xl font-extrabold text-ink dark:text-white">
            You just came back to the room.
          </h3>
          <p className="mt-2 max-w-md text-[13.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
            Grounding doesn&apos;t erase a feeling — it reminds your body where it is while the feeling
            passes. Nothing you typed here is saved or shared.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Button onClick={reset} size="sm" variant="soft" icon={RotateCcw}>
              Do it again
            </Button>
            <Button onClick={() => setDone(false)} size="sm" variant="ghost" icon={ArrowRight}>
              Back to my answers
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Step pips */}
      <div className="flex flex-wrap gap-1.5">
        {groundingSteps.map((s, index) => {
          const active = index === stepIndex
          const finished = index < stepIndex
          return (
            <button
              key={s.n}
              type="button"
              onClick={() => setStepIndex(index)}
              aria-current={active ? 'step' : undefined}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold transition ${
                active
                  ? 'border-white/80 bg-white/85 text-plum shadow-sm dark:border-white/20 dark:bg-white/15 dark:text-white'
                  : finished
                    ? 'border-[#CFE7D9] bg-[#E6F5EC] text-[#3C6B50] dark:border-[#3C6450] dark:bg-[#2C4A3A] dark:text-[#D9F6E5]'
                    : 'border-white/50 bg-white/35 text-ink/45 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:text-white/45'
              }`}
            >
              {finished ? <Check size={10} strokeWidth={3.5} /> : s.n}
              <span className="capitalize">{s.sense}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stepIndex}
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.28 }}
          className="mt-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-extrabold text-ink dark:text-white">{step.title}</h3>
            <span className="text-[11.5px] font-extrabold text-ink/45 dark:text-white/45">
              {current.length}/{step.n}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-ink/50 dark:text-white/50">
            {step.hint}
          </p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <label htmlFor="grounding-input" className="sr-only">
              Add something you can {step.sense}
            </label>
            <input
              id="grounding-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  add()
                }
              }}
              maxLength={80}
              disabled={complete}
              placeholder={complete ? 'That is all five — lovely.' : `Something you can ${step.sense}…`}
              className="field flex-1 disabled:opacity-60"
            />
            <Button onClick={add} size="md" icon={Plus} disabled={complete} className="justify-center">
              Add
            </Button>
          </div>

          <div className="mt-3 min-h-[3rem]">
            <AnimatePresence initial={false}>
              {current.length === 0 ? (
                <p className="text-[12px] font-semibold italic text-ink/35 dark:text-white/35">
                  Your list will appear here — private, and only while you are on this page.
                </p>
              ) : (
                <ul className="flex flex-wrap gap-1.5">
                  {current.map((item, index) => (
                    <motion.li
                      key={`${item}-${index}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-[12px] font-bold text-ink/70 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white/75"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        aria-label={`Remove ${item}`}
                        className="rounded-full text-ink/35 transition hover:text-ink dark:text-white/35 dark:hover:text-white"
                      >
                        <X size={11} strokeWidth={3} />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </AnimatePresence>
          </div>

          {/* progress bar */}
          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.07] dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FFB3CE] via-[#C9A7EB] to-[#9FC4F0]"
                animate={{ width: `${(current.length / step.n) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <Button onClick={next} size="sm" variant={complete ? 'primary' : 'soft'} iconRight={ArrowRight}>
              {stepIndex === groundingSteps.length - 1 ? 'Finish' : 'Next sense'}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        onClick={reset}
        className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold text-ink/35 underline decoration-ink/15 underline-offset-2 transition hover:text-ink/70 dark:text-white/35 dark:decoration-white/15"
      >
        <RotateCcw size={10} /> Start over
      </button>
    </div>
  )
}
