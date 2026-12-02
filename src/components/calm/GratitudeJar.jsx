import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import Button from '../ui/Button'
import { KEYS, uid } from '../../lib/storage'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { gratitudePrompts } from '../../lib/content'
import { isoDay } from '../../lib/date'
import { useToast } from '../../context/ToastContext'
import { useSound } from '../../context/SoundContext'

export default function GratitudeJar() {
  const [all, setAll] = useLocalStorage(KEYS.gratitude, [])
  const [draft, setDraft] = useState('')
  const [prompt] = useState(() => gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)])
  const { notify } = useToast()
  const { play } = useSound()

  const today = isoDay()
  const todayItems = all.filter((item) => item.date === today)
  const full = todayItems.length >= 5

  const add = () => {
    const value = draft.trim()
    if (!value) {
      notify({ tone: 'gentle', title: 'Tiny is fine.', message: '“This chair” is a completely valid entry.' })
      return
    }
    if (full) return
    setAll((list) => [...list, { id: uid(), text: value.slice(0, 120), date: today, at: Date.now() }].slice(-200))
    setDraft('')
    play('pop')
  }

  return (
    <div className="grid gap-5 sm:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-[#FFF7E4]/90 to-[#FFEFF3]/80 p-4 dark:border-white/10 dark:from-[#3B3327]/80 dark:to-[#3A2A35]/70">
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-ink/40 dark:text-white/40">
            today&apos;s tiny prompt
          </p>
          <p className="mt-1 font-hand text-2xl leading-tight text-ink/70 dark:text-white/75">{prompt}</p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <label htmlFor="gratitude-input" className="sr-only">
              Something you are grateful for
            </label>
            <input
              id="gratitude-input"
              value={draft}
              maxLength={120}
              disabled={full}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  add()
                }
              }}
              placeholder={full ? 'Five is plenty for one day.' : 'One small good thing…'}
              className="field flex-1 disabled:opacity-60"
            />
            <Button onClick={add} size="md" icon={Plus} disabled={full} className="justify-center">
              Add
            </Button>
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap gap-1.5">
              <AnimatePresence initial={false}>
                {todayItems.map((item, index) => (
                  <motion.span
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[12px] font-bold text-ink/70 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white/75"
                  >
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-peach/70 text-[9px] font-extrabold text-[#8A5232] dark:bg-white/15 dark:text-white">
                      {index + 1}
                    </span>
                    {item.text}
                    <button
                      type="button"
                      onClick={() => setAll((list) => list.filter((entry) => entry.id !== item.id))}
                      aria-label={`Remove ${item.text}`}
                      className="text-ink/30 transition hover:text-ink dark:text-white/30 dark:hover:text-white"
                    >
                      <X size={11} strokeWidth={3} />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
              {todayItems.length === 0 ? (
                <span className="text-[12px] font-semibold italic text-ink/35 dark:text-white/35">
                  The jar is empty and that is okay. Start absurdly small.
                </span>
              ) : null}
            </div>
            <p className="mt-3 text-[10.5px] font-bold text-ink/30 dark:text-white/30">
              {todayItems.length}/5 today · saved on this device
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center rounded-3xl border border-white/70 bg-white/45 p-4 text-center dark:border-white/10 dark:bg-white/[0.04]">
        <div className="relative mb-2 h-24 w-20 rounded-b-[2rem] rounded-t-2xl border-2 border-white/80 bg-gradient-to-b from-peach/50 to-pink/60 shadow-inner dark:border-white/15 dark:from-[#5A3F38]/70 dark:to-[#5B3A52]/70">
          <div className="absolute inset-x-2 top-3 bottom-6 flex flex-wrap content-end justify-center gap-1 overflow-hidden">
            {todayItems.map((item) => (
              <span key={item.id} className="h-2.5 w-2.5 rounded-full bg-white/90 shadow-sm dark:bg-white/70" />
            ))}
          </div>
          <div className="absolute inset-x-0 -top-2 mx-auto h-3 w-14 rounded-full border-2 border-white/80 bg-lavender/70 dark:border-white/20 dark:bg-[#6B5A8E]" />
        </div>
        <p className="font-hand text-xl leading-tight text-ink/55 dark:text-white/55">
          {todayItems.length >= 3 ? 'look at that little jar filling up.' : 'your jar, your pace.'}
        </p>
        <p className="mt-1 max-w-[12rem] text-[11px] font-semibold leading-relaxed text-ink/35 dark:text-white/35">
          Gratitude is not a cure. It is just a small light you can switch on.
        </p>
      </div>
    </div>
  )
}
