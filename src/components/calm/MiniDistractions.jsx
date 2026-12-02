import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Pencil, Sparkles } from 'lucide-react'
import DoodlePad from './DoodlePad'
import MemoryJar from './MemoryJar'
import GratitudeJar from './GratitudeJar'

const TABS = [
  {
    id: 'doodle',
    label: 'Doodle',
    icon: Pencil,
    blurb: 'No talent required. Just a pen and an empty page that does not judge.',
  },
  {
    id: 'memory',
    label: 'A good memory',
    icon: Sparkles,
    blurb: 'A prompt to visit somewhere kinder in your head for a moment.',
  },
  {
    id: 'gratitude',
    label: 'Tiny gratitude',
    icon: Heart,
    blurb: 'Up to five small good things. Not a personality test, just a jar.',
  },
]

export default function MiniDistractions() {
  const [tab, setTab] = useState('doodle')
  const active = TABS.find((item) => item.id === tab) || TABS[0]

  return (
    <div>
      <div
        className="flex flex-wrap gap-1.5 rounded-2xl border border-white/60 bg-white/40 p-1.5 dark:border-white/10 dark:bg-white/[0.04]"
        role="tablist"
        aria-label="Mini distraction activities"
      >
        {TABS.map((item) => {
          const selected = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              id={`tab-${item.id}`}
              onClick={() => setTab(item.id)}
              className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[12px] font-extrabold transition ${
                selected
                  ? 'text-plum dark:text-white'
                  : 'text-ink/50 hover:bg-white/50 hover:text-ink dark:text-white/50 dark:hover:bg-white/10'
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="distraction-tab"
                  className="absolute inset-0 -z-10 rounded-xl border border-white/90 bg-white/90 shadow-sm dark:border-white/15 dark:bg-white/15"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              ) : null}
              <item.icon size={13} />
              {item.label}
            </button>
          )
        })}
      </div>

      <p className="mt-2.5 px-1 text-[11.5px] font-semibold leading-relaxed text-ink/45 dark:text-white/45">
        {active.blurb}
      </p>

      <div className="mt-3" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {tab === 'doodle' ? <DoodlePad /> : null}
            {tab === 'memory' ? <MemoryJar /> : null}
            {tab === 'gratitude' ? <GratitudeJar /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
