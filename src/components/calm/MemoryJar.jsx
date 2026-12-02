import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Shuffle, Sparkles, Trash2 } from 'lucide-react'
import Button from '../ui/Button'
import { KEYS, uid } from '../../lib/storage'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { memoryPrompts } from '../../lib/content'
import { formatDay, isoDay } from '../../lib/date'
import { useToast } from '../../context/ToastContext'

const randomPrompt = (current) => {
  const pool = memoryPrompts.filter((p) => p !== current)
  return pool[Math.floor(Math.random() * pool.length)] || memoryPrompts[0]
}

export default function MemoryJar() {
  const [entries, setEntries] = useLocalStorage(KEYS.memory, [])
  const [prompt, setPrompt] = useState(() => memoryPrompts[0])
  const [text, setText] = useState('')
  const { notify } = useToast()

  const save = () => {
    const value = text.trim()
    if (!value) {
      notify({ tone: 'gentle', title: 'Write a line first.', message: 'A fragment is enough — “the smell of rain” counts.' })
      return
    }
    setEntries((list) => [{ id: uid(), prompt, text: value.slice(0, 600), date: isoDay(), at: Date.now() }, ...list].slice(0, 40))
    setText('')
    notify({ tone: 'success', title: 'Kept, safely, on this device.', message: 'You can come back to this on a harder day.' })
  }

  return (
    <div>
      <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-[#FFF1E6]/90 to-[#FFEAF3]/70 p-4 dark:border-white/10 dark:from-[#3F2F2A]/80 dark:to-[#3C2A3A]/70">
        <div className="flex items-start justify-between gap-3">
          <p className="font-hand text-2xl leading-tight text-ink/70 dark:text-white/75">{prompt}</p>
          <button
            type="button"
            onClick={() => setPrompt((current) => randomPrompt(current))}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/80 px-2.5 py-1.5 text-[10.5px] font-extrabold text-ink/55 transition hover:bg-white hover:text-ink dark:bg-white/10 dark:text-white/60"
          >
            <Shuffle size={11} /> new prompt
          </button>
        </div>

        <label htmlFor="memory-text" className="sr-only">
          Your memory
        </label>
        <textarea
          id="memory-text"
          rows={3}
          maxLength={600}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Close your eyes for a second. Where does it take you?"
          className="field mt-3 resize-none bg-white/85"
        />
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-bold text-ink/30 dark:text-white/30">{text.length}/600</span>
          <Button onClick={save} size="sm" icon={Sparkles}>
            Keep this memory
          </Button>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
          kept memories {entries.length > 0 ? `· ${entries.length}` : ''}
        </p>
        {entries.length === 0 ? (
          <p className="mt-2 rounded-2xl border border-dashed border-ink/10 px-3.5 py-4 text-center text-[12px] font-semibold text-ink/35 dark:border-white/10 dark:text-white/35">
            A soft place for the good things you don&apos;t want to lose.
          </p>
        ) : (
          <ul className="mt-2 space-y-2">
            <AnimatePresence initial={false}>
              {entries.slice(0, 3).map((entry) => (
                <motion.li
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="group flex items-start gap-2 rounded-2xl border border-white/80 bg-white/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.05]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-ink/35 dark:text-white/35">
                      {formatDay(entry.date)} · {entry.prompt}
                    </p>
                    <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-ink/70 dark:text-white/70">
                      {entry.text}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEntries((list) => list.filter((item) => item.id !== entry.id))}
                    aria-label="Delete memory"
                    className="rounded-full p-1 text-ink/25 opacity-0 transition hover:bg-ink/5 hover:text-[#B1546F] group-hover:opacity-100 focus-visible:opacity-100 dark:text-white/25 dark:hover:bg-white/10"
                  >
                    <Trash2 size={13} />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </div>
  )
}
