import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Heart, RotateCcw, Sparkles } from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import FloatingDecor from '../components/decor/FloatingDecor'
import { KEYS, read, write } from '../lib/storage'
import { moods, causes, needs, causeIntro, needIntro, needPath, moodById, causeLabel } from '../lib/content'
import { useToast } from '../context/ToastContext'
import { useSound } from '../context/SoundContext'

const STEP_KEYS = ['mood', 'cause', 'need']

function readSession() {
  const saved = read(KEYS.checkin, null)
  if (!saved || saved.completedAt) return { step: 0, answers: {} }
  return {
    step: Math.min(Math.max(saved.step ?? 0, 0), 2),
    answers: { mood: saved.mood, cause: saved.cause, need: saved.need },
  }
}

export default function CheckIn() {
  const session = useMemo(readSession, [])
  const [step, setStep] = useState(session.step)
  const [answers, setAnswers] = useState(session.answers)
  const [done, setDone] = useState(false)
  const [error, setError] = useState(false)
  const { notify } = useToast()
  const { play } = useSound()

  const key = STEP_KEYS[step]
  const mood = moodById(answers.mood)

  const options = key === 'mood' ? moods : key === 'cause' ? causes : needs

  const copy = {
    mood: {
      question: "How's your heart doing today?",
      helper: 'No 1-to-10 scale. No “rate your anxiety”. Just whatever is true-ish.',
    },
    cause: {
      question: 'Do you know what made you feel this way?',
      helper: causeIntro[answers.mood] || 'It is okay if the answer is “I have no idea”.',
    },
    need: {
      question: 'What would help right now?',
      helper: needIntro[answers.mood] || 'Whatever you pick, I can work with it.',
    },
  }[key]

  const expression =
    done || answers.need === 'calm'
      ? 'comforting'
      : key === 'mood'
        ? 'happy'
        : mood?.sumo && !answers.cause
          ? mood.sumo
          : 'thinking'

  const persist = (nextAnswers, nextStep) => {
    write(KEYS.checkin, {
      mood: nextAnswers.mood,
      cause: nextAnswers.cause,
      need: nextAnswers.need,
      step: nextStep,
      at: Date.now(),
    })
  }

  const select = (option) => {
    const nextAnswers = { ...answers, [key]: option.id }
    setAnswers(nextAnswers)
    setError(false)
    play('pop')
    persist(nextAnswers, step)
  }

  const back = () => {
    if (done) {
      setDone(false)
      setStep(2)
      return
    }
    setError(false)
    setStep((s) => Math.max(0, s - 1))
  }

  const advance = () => {
    if (!answers[key]) {
      setError(true)
      notify({
        tone: 'gentle',
        title: 'Pick whichever is closest.',
        message: '“I don’t know” is a completely valid answer, bestie.',
      })
      return
    }
    if (step < 2) {
      const nextStep = step + 1
      setStep(nextStep)
      setError(false)
      persist(answers, nextStep)
      play('tap')
      return
    }
    const finished = { ...answers, step: 2, at: Date.now(), completedAt: Date.now() }
    write(KEYS.checkin, finished)
    setDone(true)
    play('success')
    notify({
      tone: 'success',
      title: 'Saved on this device.',
      message: "Nobody else can see it — not even Sumo's imaginary friends.",
    })
  }

  const reset = () => {
    setAnswers({})
    setStep(0)
    setDone(false)
    setError(false)
    write(KEYS.checkin, { step: 0, at: Date.now() })
  }

  const path = needPath[answers.need] || needPath.listen

  return (
    <div className="relative min-h-[calc(100dvh_-_74px)] overflow-hidden px-4 pb-16 pt-6 sm:px-8 sm:pt-10">
      <FloatingDecor variant="page" />
      <div className="mx-auto w-full max-w-5xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/55 px-3.5 py-2 text-[12.5px] font-extrabold text-ink/60 backdrop-blur transition hover:bg-white/85 hover:text-ink dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:text-white"
          >
            <ArrowLeft size={14} />
            Leave for now
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
              {done ? 'all done' : `step ${step + 1} of 3`}
            </span>
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    done || step >= i ? 'w-7 bg-[#B87FAE] dark:bg-[#E7B9DA]' : 'w-3.5 bg-ink/15 dark:bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/50 dark:bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#FFB3CE] via-[#C9A7EB] to-[#9FC4F0]"
            initial={false}
            animate={{ width: done ? '100%' : `${((step + 1) / 3) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <Card padded={false} className="mt-5 overflow-hidden dark:bg-white/[0.05]">
          <div className="grid md:grid-cols-[0.72fr_1.5fr]">
            {/* Sumo side */}
            <div className="relative flex items-center gap-3 overflow-hidden bg-gradient-to-br from-pink/55 via-lavender/40 to-peach/20 p-5 md:flex-col md:justify-center md:gap-2 md:p-7 dark:from-[#4A2F44]/60 dark:via-[#3B3159]/50 dark:to-transparent">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
              <Sumo
                expression={expression}
                size={168}
                floating
                className="shrink-0 drop-shadow-[0_20px_24px_rgba(73,54,79,0.16)] md:w-full md:max-w-[220px]"
              />
              <div className="max-w-[13rem] text-left md:max-w-[15rem] md:text-center">
                <p className="font-hand text-xl leading-tight text-ink/60 dark:text-white/65">
                  {done ? 'thanks for being honest.' : 'take your time, bestie.'}
                </p>
                <p className="mt-1 text-[11.5px] font-bold leading-relaxed text-ink/40 dark:text-white/40">
                  {done ? 'No wrong answers were recorded.' : 'Nothing here is permanent.'}
                </p>
              </div>
            </div>

            {/* Question side */}
            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="font-hand text-2xl text-ink/45 dark:text-white/50">here&apos;s what you told me</p>
                    <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl dark:text-white">
                      {path.title}
                    </h1>
                    <p className="mt-2.5 text-[14.5px] font-semibold leading-relaxed text-ink/65 dark:text-white/65">
                      {path.body}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="chip">
                        <Icon name={mood?.icon || 'Sparkles'} size={13} />
                        {mood?.label || 'unsure'}
                      </span>
                      <span className="chip">{causeLabel(answers.cause) || 'no reason needed'}</span>
                      <span className="chip">needs: {answers.need}</span>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <Button as={Link} to={path.primary.to} icon={Heart} size="md" className="justify-center">
                        {path.primary.label}
                      </Button>
                      <Button
                        as={Link}
                        to={path.secondary.to}
                        variant="soft"
                        size="md"
                        iconRight={ArrowRight}
                        className="justify-center"
                      >
                        {path.secondary.label}
                      </Button>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4 text-[11.5px] font-bold text-ink/45 dark:text-white/45">
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 transition hover:bg-ink/[0.05] hover:text-ink/80 dark:hover:bg-white/10 dark:hover:text-white/80"
                      >
                        <RotateCcw size={12} /> Start over
                      </button>
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles size={12} /> Saved locally, no account
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -22 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {key !== 'mood' && mood ? (
                      <span className="chip mb-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E4577B]" />
                        you said: {mood.label.toLowerCase()}
                      </span>
                    ) : null}

                    <h1 className="font-display text-[26px] font-extrabold leading-tight text-ink sm:text-[30px] dark:text-white">
                      {copy.question}
                    </h1>
                    <p className="mt-2 max-w-lg text-[14px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
                      {copy.helper}
                    </p>

                    <div
                      role="group"
                      aria-label={copy.question}
                      className={`mt-5 grid gap-2.5 ${key === 'mood' ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} ${
                        error ? 'animate-wiggle' : ''
                      }`}
                    >
                      {options.map((option, index) => {
                        const selected = answers[key] === option.id
                        return (
                          <motion.button
                            key={option.id}
                            type="button"
                            onClick={() => select(option)}
                            aria-pressed={selected}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.04 * index, duration: 0.2 }}
                            className={`group flex items-start gap-3 rounded-3xl border px-4 py-3.5 text-left transition-all duration-300 ${
                              selected
                                ? 'border-[#C79BD6] bg-white shadow-[0_12px_30px_-16px_rgba(150,100,170,0.7)] ring-2 ring-[#C79BD6]/35 dark:border-[#B98ED0] dark:bg-white/15'
                                : 'border-white/70 bg-white/50 hover:-translate-y-0.5 hover:border-white hover:bg-white/80 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.09]'
                            }`}
                          >
                            <span
                              className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-2xl transition ${
                                selected
                                  ? 'bg-gradient-to-br from-pink to-lavender text-plum dark:from-[#8A5F86] dark:to-[#5E4A86] dark:text-white'
                                  : 'bg-ink/[0.05] text-ink/55 dark:bg-white/10 dark:text-white/60'
                              }`}
                            >
                              <Icon name={option.icon} size={17} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-[14.5px] font-bold leading-snug text-ink dark:text-white">
                                {option.label}
                              </span>
                              <span className="mt-0.5 block text-[11.5px] font-semibold text-ink/45 dark:text-white/45">
                                {option.note}
                              </span>
                            </span>
                            <span
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                                selected
                                  ? 'border-transparent bg-[#B87FAE] text-white'
                                  : 'border-ink/15 text-transparent dark:border-white/20'
                              }`}
                              aria-hidden="true"
                            >
                              <Check size={12} strokeWidth={3.5} />
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>

                    <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-[12px] font-bold text-[#B1546F] dark:text-[#FFB3C8]">
                      {error ? 'Choose whichever is closest — or “I don’t know”. Both are real answers.' : ''}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <Button
                        onClick={back}
                        variant="ghost"
                        size="sm"
                        icon={ArrowLeft}
                        disabled={step === 0}
                      >
                        Back
                      </Button>
                      <Button onClick={advance} size="md" iconRight={step === 2 ? Check : ArrowRight}>
                        {step === 2 ? 'See what I need' : 'Continue'}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Card>

        <p className="mx-auto mt-5 max-w-xl text-center text-[11.5px] font-semibold leading-relaxed text-ink/40 dark:text-white/40">
          Answers are saved in this browser only, so you can pick up where you left off. SUMO is
          emotional support, not a therapist or emergency service.
        </p>
      </div>
    </div>
  )
}
