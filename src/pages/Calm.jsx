import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Moon, Sparkles, Wind } from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pill from '../components/ui/Pill'
import FloatingDecor from '../components/decor/FloatingDecor'
import BreathingBubble from '../components/calm/BreathingBubble'
import GroundingGame from '../components/calm/GroundingGame'
import ComfortCards from '../components/calm/ComfortCards'
import MiniDistractions from '../components/calm/MiniDistractions'
import QuietSpace from '../components/calm/QuietSpace'

const SECTIONS = [
  { id: 'breathe', label: 'Breathe', icon: Wind },
  { id: 'ground', label: 'Ground', icon: Sparkles },
  { id: 'comfort', label: 'Comfort', icon: Moon },
  { id: 'distractions', label: 'Distract', icon: Sparkles },
  { id: 'quiet', label: 'Quiet', icon: Moon },
]

function SectionCard({ id, index, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <Card className="relative dark:bg-white/[0.05]">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 font-hand text-3xl font-bold leading-none text-[#C08BB4] dark:text-[#E7B9DA]">
              {String(index).padStart(2, '0')}
            </span>
            <div>
              <h2 className="font-display text-xl font-extrabold leading-tight text-ink sm:text-2xl dark:text-white">
                {title}
              </h2>
              <p className="mt-1 max-w-lg text-[12.5px] font-semibold leading-relaxed text-ink/50 dark:text-white/50">
                {subtitle}
              </p>
            </div>
          </div>
        </div>
        {children}
      </Card>
    </section>
  )
}

export default function Calm() {
  const [quietOpen, setQuietOpen] = useState(false)

  return (
    <div className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
      <FloatingDecor variant="page" />

      <div className="mx-auto w-full max-w-5xl">
        {/* Header */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Pill icon={Moon} tone="lavender">
              sumo&apos;s calm corner
            </Pill>
            <h1 className="mt-4 max-w-lg font-display text-[2.2rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl dark:text-white">
              Let&apos;s make the world
              <span className="relative ml-2 inline-block">
                <span className="relative z-10 bg-gradient-to-br from-[#B37BA8] to-[#8C8BD8] bg-clip-text text-transparent dark:from-[#FFC2E2] dark:to-[#C6C2FF]">
                  smaller.
                </span>
              </span>
            </h1>
            <p className="mt-3 max-w-md text-[14.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
              Five gentle things. None of them are a cure, and none of them need to be done “properly”.
              Pick whatever your body can manage.
            </p>
          </div>
          <div className="relative shrink-0 self-center sm:self-auto">
            <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-gradient-to-br from-pink/70 to-lavender/70 blur-2xl" />
            <Sumo expression="sleepy" size={168} floating className="sm:w-[190px] sm:max-w-none" />
          </div>
        </div>

        {/* Anchor nav */}
        <nav aria-label="Calm corner sections" className="no-scrollbar -mx-1 mt-6 flex gap-1.5 overflow-x-auto px-1 py-1">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-3.5 py-2 text-[12px] font-extrabold text-ink/60 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white/60 dark:hover:text-white"
            >
              <section.icon size={13} />
              {section.label}
            </a>
          ))}
        </nav>

        <div className="mt-5 space-y-4">
          <SectionCard
            id="breathe"
            index={1}
            title="The breathing bubble"
            subtitle="Four in, two hold, six out. Follow the glow — or don't, and just watch it. Both count."
          >
            <BreathingBubble />
          </SectionCard>

          <SectionCard
            id="ground"
            index={2}
            title="5-4-3-2-1 grounding"
            subtitle="When your head is somewhere loud, this walks your senses back into the room."
          >
            <GroundingGame />
          </SectionCard>

          <SectionCard
            id="comfort"
            index={3}
            title="Comfort cards"
            subtitle="A tiny deck of things Sumo would say if she were sitting next to you."
          >
            <ComfortCards />
          </SectionCard>

          <SectionCard
            id="distractions"
            index={4}
            title="Mini distractions"
            subtitle="Doodle, visit a good memory, or fill a jar with small good things."
          >
            <MiniDistractions />
          </SectionCard>

          {/* Quiet space */}
          <section id="quiet" className="scroll-mt-24">
            <div className="relative overflow-hidden rounded-4xl border border-white/40 bg-gradient-to-br from-[#3B2B48] via-[#4A3459] to-[#2C2238] p-7 text-center shadow-lift sm:p-10">
              <div className="pointer-events-none absolute inset-0 opacity-70">
                {[
                  ['10%', '20%', 2],
                  ['24%', '70%', 1.6],
                  ['78%', '16%', 2.2],
                  ['88%', '62%', 1.8],
                  ['48%', '10%', 1.4],
                  ['62%', '82%', 2],
                ].map(([left, top, size], index) => (
                  <span
                    key={index}
                    className="absolute animate-twinkle rounded-full bg-white/80"
                    style={{ left, top, width: size * 2.4, height: size * 2.4, animationDelay: `${index * 0.6}s` }}
                  />
                ))}
              </div>
              <div className="relative">
                <Pill tone="plum" icon={Moon} className="!border-white/20 !bg-white/10 !text-white/70">
                  quiet space
                </Pill>
                <h2 className="mx-auto mt-4 max-w-md font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  A room with nothing in it except you.
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-[13px] font-semibold leading-relaxed text-white/55">
                  No prompts. No goals. A slow gradient, a sleeping Sumo, and permission to do
                  absolutely nothing for a minute.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button onClick={() => setQuietOpen(true)} size="lg" variant="soft" icon={Moon} className="!bg-white/90 !text-plum">
                    Enter the quiet space
                  </Button>
                  <Link
                    to="/talk"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] font-extrabold text-white/65 transition hover:bg-white/10 hover:text-white"
                  >
                    Talk instead <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-xl text-center text-[11.5px] font-semibold leading-relaxed text-ink/40 dark:text-white/40"
        >
          If breathing or grounding makes you feel worse, stop. These are small supports, not
          treatment. Persistent panic, sleeplessness or hopelessness deserve a real professional — and
          that is not a failure.
        </motion.p>
      </div>

      <QuietSpace open={quietOpen} onClose={() => setQuietOpen(false)} />
    </div>
  )
}
