import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BookHeart,
  Heart,
  LockKeyhole,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import FloatingDecor from '../components/decor/FloatingDecor'
import SpeechBubble from '../components/decor/SpeechBubble'
import Button from '../components/ui/Button'
import Pill from '../components/ui/Pill'
import Card from '../components/ui/Card'
import SectionHeading from '../components/ui/SectionHeading'
import GlassNote from '../components/ui/Badge'

const EXPRESSION_LABELS = [
  { id: 'happy', label: 'Happy' },
  { id: 'concerned', label: 'Concerned' },
  { id: 'sleepy', label: 'Sleepy' },
  { id: 'excited', label: 'Excited' },
  { id: 'comforting', label: 'Comforting' },
  { id: 'thinking', label: 'Thinking' },
]

const ROOMS = [
  {
    to: '/talk',
    icon: MessageCircleHeart,
    title: 'Talk to Sumo',
    text: 'A best friend who never gets tired of your voice. No fixing, no judging.',
    tint: 'from-pink/80 to-lavender/50',
    tag: 'the couch',
  },
  {
    to: '/calm',
    icon: Wind,
    title: "Sumo's Calm Corner",
    text: 'Breathing bubble, grounding game, comfort cards, doodles and a quiet room.',
    tint: 'from-lavender/80 to-peach/40',
    tag: 'the soft room',
  },
  {
    to: '/diary',
    icon: BookHeart,
    title: 'Letters to My Heart',
    text: 'A private, dreamy diary with moods, prompts and a calendar of your days.',
    tint: 'from-peach/70 to-pink/40',
    tag: 'the notebook',
  },
  {
    to: '/wins',
    icon: Sparkles,
    title: 'Little Wins',
    text: 'Water drunk, shower taken, message sent. Tiny evidence that you are trying.',
    tint: 'from-[#FFE9B8]/80 to-pink/40',
    tag: 'the jar',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Check in with your heart',
    text: 'Three soft questions. No scales from 1 to 10, no “rate your anxiety”. Just what is true.',
  },
  {
    n: '02',
    title: 'Pick something gentle',
    text: 'Talk, breathe, doodle, write, or just sit in the quiet room with the lights low.',
  },
  {
    n: '03',
    title: 'Leave a little lighter',
    text: 'No transformation required. Feeling 4% softer is still a whole win.',
  },
]

export default function Home() {
  const [expression, setExpression] = useState('happy')
  const reduceMotion = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const springX = useSpring(mx, { stiffness: 55, damping: 18 })
  const springY = useSpring(my, { stiffness: 55, damping: 18 })
  const driftX = useTransform(springX, [-0.5, 0.5], [-14, 14])
  const driftY = useTransform(springY, [-0.5, 0.5], [-10, 10])
  const counterX = useTransform(springX, [-0.5, 0.5], [8, -8])

  const handleMove = (event) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <div className="relative overflow-x-clip">
      {/* ---------------- HERO ---------------- */}
      <section
        onMouseMove={handleMove}
        onMouseLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        className="relative overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14"
      >
        <FloatingDecor variant="hero" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-6">
          {/* Left: words */}
          <div className="relative z-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:justify-start"
            >
              <Pill icon={Heart} tone="pink">
                your pocket-sized feelings friend
              </Pill>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[2.55rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.1rem] dark:text-white"
            >
              Hey, it&apos;s okay
              <br />
              to{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-br from-[#C4709A] via-[#A876C4] to-[#7C8CD8] bg-clip-text text-transparent dark:from-[#FFC2E2] dark:via-[#D9C6FF] dark:to-[#B7C5FF]">
                  not be okay.
                </span>
                <svg
                  viewBox="0 0 320 22"
                  className="absolute -bottom-2 left-0 h-4 w-full text-pink dark:text-[#8A5F86]"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 14c52-9 108-11 160-6 46 4 96 2 152-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="mx-auto mt-6 max-w-md text-[16.5px] font-semibold leading-relaxed text-ink/65 sm:text-[17.5px] lg:mx-0 dark:text-white/65"
            >
              You don&apos;t have to explain your tears. Let&apos;s figure out what your heart needs
              today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            >
              <Button to="/check-in" size="lg" icon={Heart}>
                I need a little Sumo time
              </Button>
              <Button to="/calm" size="lg" variant="soft" iconRight={ArrowRight}>
                I&apos;m just exploring
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] font-bold text-ink/45 lg:justify-start dark:text-white/45"
            >
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole size={13} /> No account, no email
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={13} /> Stays on your device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart size={13} /> Free, always
              </span>
            </motion.div>
          </div>

          {/* Right: Sumo */}
          <div className="relative mx-auto mt-2 w-full max-w-[27rem] lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* halo */}
              <div className="absolute inset-x-2 top-4 bottom-8 rounded-[46%] bg-gradient-to-br from-pink/70 via-lavender/60 to-peach/50 blur-[2px] dark:from-[#5B3A5E]/60 dark:via-[#423A68]/60 dark:to-[#5A3A3A]/40" />
              <div className="absolute inset-x-8 top-10 bottom-14 rounded-[46%] border border-white/60 dark:border-white/10" />
              <span className="absolute left-6 top-10 h-2.5 w-2.5 rounded-full bg-white/80 dark:bg-white/40" />
              <span className="absolute right-10 top-24 h-2 w-2 rounded-full bg-white/70 dark:bg-white/30" />
              <motion.div style={reduceMotion ? undefined : { x: driftX, y: driftY }} className="relative">
                <Sumo
                  expression={expression}
                  wave
                  className="h-auto w-full drop-shadow-[0_30px_40px_rgba(120,80,110,0.18)]"
                  size={432}
                  title={`Sumo looking ${expression}`}
                />
              </motion.div>

              <div className="absolute -left-1 top-4 z-20 w-max max-w-[13.5rem] sm:-left-6">
                <SpeechBubble tail="bottom-left" delay={0.8}>
                  <span className="font-hand text-[19px] leading-tight">Bestie, come here.</span>
                  <span className="mt-0.5 block text-[12.5px] font-semibold text-plum/70 dark:text-white/70">
                    Tell me what&apos;s happening.
                  </span>
                </SpeechBubble>
              </div>

              <motion.div style={reduceMotion ? undefined : { x: counterX }} className="absolute -bottom-1 -left-2 z-20 sm:-left-6">
                <GlassNote icon={Sparkles} eyebrow="tiny reminder" delay={1.1} rotate={-3}>
                  You&apos;re allowed to feel things without a reason.
                </GlassNote>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, type: 'spring', stiffness: 180, damping: 20 }}
                className="glass absolute -right-1 bottom-1 z-20 hidden items-center gap-2.5 rounded-3xl px-3.5 py-2.5 sm:flex"
                style={{ rotate: '3deg' }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-pink/70 text-plum dark:bg-white/15 dark:text-white">
                  <Heart size={14} fill="currentColor" />
                </span>
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ink/40 dark:text-white/45">
                    currently
                  </p>
                  <p className="font-display text-[12.5px] font-bold text-ink/80 dark:text-white/85">
                    holding space for you
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Expression switcher */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="relative z-20 mt-4 flex flex-col items-center gap-2"
            >
              <p className="font-hand text-lg text-ink/50 dark:text-white/50">pick Sumo&apos;s face</p>
              <div className="flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Preview Sumo's expressions">
                {EXPRESSION_LABELS.map((item) => {
                  const active = expression === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setExpression(item.id)}
                      aria-pressed={active}
                      className={`rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold transition ${
                        active
                          ? 'border-white/80 bg-white/85 text-plum shadow-sm dark:border-white/25 dark:bg-white/20 dark:text-white'
                          : 'border-white/50 bg-white/35 text-ink/50 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:text-white/50 dark:hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- ROOMS ---------------- */}
      <section className="relative px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="four little rooms" title="Where would you like to go?">
              There is no right order. You can wander, leave, and come back — the door is never locked.
            </SectionHeading>
            <Link
              to="/check-in"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-[12.5px] font-extrabold text-ink/65 transition hover:bg-white hover:text-ink dark:border-white/15 dark:bg-white/10 dark:text-white/65 dark:hover:text-white"
            >
              Not sure? Start with a check-in
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.map((room, index) => (
              <motion.div
                key={room.to}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
              >
                <Link to={room.to} className="group block h-full focus-visible:outline-none">
                  <Card hover className="flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
                    <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${room.tint} opacity-70`} />
                    <div className="relative">
                      <div className="flex items-start justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/80 bg-white/80 text-plum shadow-sm transition duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:border-white/15 dark:bg-white/15 dark:text-white">
                          <room.icon size={20} strokeWidth={2.2} />
                        </span>
                        <span className="font-hand text-base text-ink/40 dark:text-white/40">{room.tag}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink dark:text-white">
                        {room.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
                        {room.text}
                      </p>
                    </div>
                    <span className="relative inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-ink/70 dark:text-white/70">
                      Step inside
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="relative px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <Card padded={false} className="overflow-hidden dark:bg-white/[0.045]">
            <div className="grid md:grid-cols-[1.05fr_1.4fr]">
              <div className="relative flex flex-col justify-between gap-6 bg-gradient-to-br from-lavender/60 via-pink/40 to-cream/20 p-7 sm:p-9 dark:from-[#3B3159]/60 dark:via-[#3A2A3F]/60 dark:to-transparent">
                <div>
                  <p className="font-hand text-xl text-ink/50 dark:text-white/55">the whole method</p>
                  <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-ink sm:text-[1.7rem] dark:text-white">
                    Softness, not a strategy deck.
                  </h2>
                  <p className="mt-2.5 max-w-xs text-[14px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
                    SUMO was built for the moments between “I&apos;m fine” and actually being fine.
                  </p>
                </div>
                <div className="flex items-end gap-3">
                  <Sumo expression="comforting" size={120} className="shrink-0" />
                  <div className="mb-3 rounded-3xl rounded-bl-md border border-white/80 bg-white/80 px-3.5 py-2.5 text-[12.5px] font-bold leading-snug text-plum shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white">
                    I&apos;ll never tell you to just smile more. Promise.
                  </div>
                </div>
              </div>
              <div className="divide-y divide-ink/[0.06] dark:divide-white/[0.07]">
                {STEPS.map((step) => (
                  <div key={step.n} className="flex gap-4 p-6 sm:items-center sm:gap-5 sm:p-7">
                    <span className="font-hand text-3xl font-bold text-[#C08BB4] dark:text-[#E7B9DA]">{step.n}</span>
                    <div>
                      <h3 className="font-display text-[16.5px] font-bold text-ink dark:text-white">{step.title}</h3>
                      <p className="mt-1 text-[13.5px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ---------------- PROMISE / CTA ---------------- */}
      <section className="relative px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="font-hand text-2xl text-ink/45 dark:text-white/50">a small, honest promise</p>
          <h2 className="mx-auto mt-2 max-w-2xl font-display text-3xl font-extrabold leading-tight text-ink sm:text-[2.6rem] dark:text-white">
            SUMO is a companion, not a clinician.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
            She won&apos;t diagnose you, replace therapy, or handle emergencies. What she can do is sit
            with you, help you breathe, and keep your words on your own device. For anything urgent,
            please reach a real human — there&apos;s a button in the footer for exactly that.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
            <Button to="/check-in" size="lg" icon={Heart}>
              Start a gentle check-in
            </Button>
            <Button to="/talk" size="lg" variant="soft" iconRight={ArrowRight}>
              Or just say hi to Sumo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
