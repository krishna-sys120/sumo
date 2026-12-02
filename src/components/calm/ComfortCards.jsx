import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, RefreshCw, Shuffle, Sparkles } from 'lucide-react'
import Sumo from '../mascot/Sumo'
import { comfortCards } from '../../lib/content'
import { useSound } from '../../context/SoundContext'

function shuffled(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function ComfortCards() {
  const [deck, setDeck] = useState(() => shuffled(comfortCards))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const { play } = useSound()
  const total = useMemo(() => deck.length, [deck])

  const reveal = () => {
    if (flipped) {
      next()
      return
    }
    setFlipped(true)
    play('reveal')
  }

  const next = () => {
    setFlipped(false)
    window.setTimeout(() => {
      setIndex((i) => (i + 1) % total)
      play('tap')
    }, 160)
  }

  const shuffle = () => {
    setDeck(shuffled(comfortCards))
    setIndex(0)
    setFlipped(false)
    play('pop')
  }

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[1.15fr_1fr]">
      <div>
        <div className="[perspective:1400px]">
          <button
            type="button"
            onClick={reveal}
            className="block w-full text-left"
            aria-label={flipped ? 'Show another comfort card' : 'Reveal this comfort card'}
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[208px] w-full [transform-style:preserve-3d]"
            >
              {/* Front */}
              <div
                aria-hidden={flipped}
                className="absolute inset-0 overflow-hidden rounded-4xl border border-white/80 bg-gradient-to-br from-[#FFE9F2] via-[#F6EFFF] to-[#FFF3E9] p-5 shadow-soft [backface-visibility:hidden] dark:border-white/10 dark:from-[#4A3040] dark:via-[#3C3350] dark:to-[#40302C]"
              >
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-[#D4739A] shadow-sm dark:bg-white/15 dark:text-[#FFC2DA]">
                    <Heart size={20} fill="currentColor" />
                  </span>
                  <p className="font-hand text-2xl text-ink/70 dark:text-white/75">a little comfort card</p>
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-ink/35 dark:text-white/35">
                    tap to open
                  </p>
                </div>
                <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/50" />
                <span className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full border border-white/40" />
              </div>

              {/* Back */}
              <div
                aria-hidden={!flipped}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-4xl border border-white/85 bg-white/95 p-6 shadow-lift [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-white/15 dark:bg-[#352A42]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-pink/60 px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-plum dark:bg-white/10 dark:text-white/70">
                    <Sparkles size={10} /> from Sumo
                  </span>
                  <span className="font-hand text-base text-ink/35 dark:text-white/35">
                    {index + 1}/{total}
                  </span>
                </div>
                <p className="mt-2 font-display text-[17px] font-bold leading-snug text-ink dark:text-white">
                  {deck[index]}
                </p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink/30 dark:text-white/30">
                  tap the card for another
                </p>
              </div>
            </motion.div>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3.5 py-2 text-[11.5px] font-extrabold text-ink/65 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/10 dark:text-white/65 dark:hover:text-white"
          >
            <RefreshCw size={12} /> Another card
          </button>
          <button
            type="button"
            onClick={shuffle}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3.5 py-2 text-[11.5px] font-extrabold text-ink/65 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/10 dark:text-white/65 dark:hover:text-white"
          >
            <Shuffle size={12} /> Shuffle the deck
          </button>
          <AnimatePresence>
            {flipped ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-[11px] font-bold text-ink/40 dark:text-white/40"
              >
                Take it with you. It&apos;s yours now.
              </motion.span>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <Sumo expression="comforting" size={190} floating className="shrink-0" />
        <p className="max-w-[15rem] font-hand text-xl leading-tight text-ink/55 dark:text-white/55">
          you don&apos;t have to believe it yet. just read it twice.
        </p>
      </div>
    </div>
  )
}
