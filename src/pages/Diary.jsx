import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Lock,
  PenLine,
  Pencil,
  Quote,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pill from '../components/ui/Pill'
import Modal from '../components/ui/Modal'
import EmptyState from '../components/ui/EmptyState'
import FloatingDecor from '../components/decor/FloatingDecor'
import { KEYS, uid } from '../lib/storage'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { diaryMoods, diaryMood, journalPrompts } from '../lib/content'
import { formatDay, isoDay, monthGrid, monthLabel, WEEKDAYS } from '../lib/date'
import { useToast } from '../context/ToastContext'
import { useSound } from '../context/SoundContext'

const todayIso = isoDay()
const THIS_MONTH = new Date()

export default function Diary() {
  const [entries, setEntries] = useLocalStorage(KEYS.journal, [])
  const [draft, setDraft] = useState({ body: '', mood: 'okay' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [selectedDay, setSelectedDay] = useState(null)
  const [expandedId, setExpandedId] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [month, setMonth] = useState({ year: THIS_MONTH.getFullYear(), month: THIS_MONTH.getMonth() })
  const textareaRef = useRef(null)
  const composerRef = useRef(null)
  const { notify } = useToast()
  const { play } = useSound()

  const sorted = useMemo(
    () => [...entries].sort((a, b) => (b.at || 0) - (a.at || 0)),
    [entries],
  )

  const countByDay = useMemo(() => {
    return sorted.reduce((acc, entry) => {
      const key = entry.date || isoDay(new Date(entry.at || Date.now()))
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})
  }, [sorted])

  const visible = selectedDay ? sorted.filter((entry) => entry.date === selectedDay) : sorted
  const cells = useMemo(() => monthGrid(month.year, month.month), [month])
  const editing = editingId ? entries.find((entry) => entry.id === editingId) : null

  const changeMonth = (delta) => {
    setMonth(({ year, month: m }) => {
      const next = new Date(year, m + delta, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
    play('tap')
  }

  const resetComposer = () => {
    setDraft({ body: '', mood: 'okay' })
    setEditingId(null)
    setError('')
  }

  const startEdit = (entry) => {
    setDraft({ body: entry.body, mood: entry.mood || 'okay' })
    setEditingId(entry.id)
    setError('')
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    textareaRef.current?.focus({ preventScroll: true })
  }

  const insertPrompt = (prompt) => {
    setDraft((current) => ({
      ...current,
      body: current.body ? `${current.body.trimEnd()}\n\n${prompt}\n` : `${prompt}\n`,
    }))
    setError('')
    textareaRef.current?.focus()
  }

  const saveEntry = () => {
    const body = draft.body.trim()
    if (!body) {
      setError('An entry needs at least one word. A single emoji is also a word, honestly.')
      notify({ tone: 'gentle', title: 'Nothing to save yet.', message: 'Even “today was weird” is a whole entry.' })
      textareaRef.current?.focus()
      return
    }
    if (editingId) {
      setEntries((list) =>
        list.map((entry) =>
          entry.id === editingId ? { ...entry, body, mood: draft.mood, updatedAt: Date.now() } : entry,
        ),
      )
      notify({ tone: 'success', title: 'Entry updated.', message: 'The rest of your diary is untouched.' })
    } else {
      const entry = {
        id: uid(),
        body,
        mood: draft.mood,
        date: isoDay(),
        at: Date.now(),
        updatedAt: Date.now(),
      }
      setEntries((list) => [entry, ...list])
      notify({ tone: 'success', title: 'Saved in this browser.', message: 'Only you can read it here.' })
      setSelectedDay(null)
    }
    play('success')
    resetComposer()
  }

  const removeEntry = () => {
    if (!pendingDelete) return
    setEntries((list) => list.filter((entry) => entry.id !== pendingDelete.id))
    if (editingId === pendingDelete.id) resetComposer()
    setPendingDelete(null)
    play('tap')
    notify({ tone: 'info', title: 'Entry deleted.', message: 'Gone from this browser for good.' })
  }

  const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0

  return (
    <div className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
      <FloatingDecor variant="page" />
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Pill icon={PenLine} tone="pink">
              letters to my heart
            </Pill>
            <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl dark:text-white">
              A diary that never
              <br className="hidden sm:block" /> asks you to be fine.
            </h1>
            <p className="mt-3 max-w-md text-[14.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
              Write it messy. Choose a mood. Come back and read it on a day you need proof that you
              survived this one.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start rounded-3xl border border-white/70 bg-white/55 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-white/[0.05]">
            <Lock size={16} className="shrink-0 text-ink/50 dark:text-white/50" />
            <p className="max-w-[14rem] text-[10.5px] font-bold leading-relaxed text-ink/50 dark:text-white/50">
              Saved in this browser only. Not encrypted, not backed up, never uploaded.
            </p>
          </div>
        </div>

        <div className="mt-7 grid items-start gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Composer */}
          <div ref={composerRef} className="scroll-mt-24 space-y-4">
            <Card className="dark:bg-white/[0.05]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Sumo expression={editing ? 'thinking' : 'comforting'} size={64} blink={false} />
                  <div>
                    <h2 className="font-display text-lg font-extrabold leading-tight text-ink dark:text-white">
                      {editing ? 'Editing a letter' : 'Write to your heart'}
                    </h2>
                    <p className="text-[11px] font-bold text-ink/40 dark:text-white/40">
                      {editing
                        ? `first written ${formatDay(editing.date)}`
                        : formatDay(todayIso, { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                  </div>
                </div>
                {editing ? (
                  <button
                    type="button"
                    onClick={resetComposer}
                    className="inline-flex items-center gap-1 rounded-full bg-ink/[0.05] px-2.5 py-1.5 text-[10.5px] font-extrabold text-ink/50 transition hover:bg-ink/10 hover:text-ink dark:bg-white/10 dark:text-white/50"
                  >
                    <X size={11} /> cancel
                  </button>
                ) : null}
              </div>

              {/* Mood */}
              <div className="mt-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/40 dark:text-white/40">
                  today feels
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Choose a mood for this entry">
                  {diaryMoods.map((mood) => {
                    const selected = draft.mood === mood.id
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setDraft((current) => ({ ...current, mood: mood.id }))}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11.5px] font-extrabold transition ${
                          selected
                            ? 'border-white/90 bg-white text-ink shadow-sm dark:border-white/25 dark:bg-white/20 dark:text-white'
                            : 'border-white/60 bg-white/40 text-ink/50 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-white/50'
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: mood.dot }} />
                        {mood.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Prompts */}
              <div className="mt-4">
                <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/40 dark:text-white/40">
                  <Quote size={11} /> if you don&apos;t know where to start
                </p>
                <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1">
                  {journalPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => insertPrompt(prompt)}
                      className="shrink-0 rounded-full border border-white/70 bg-white/50 px-3 py-1.5 text-[11px] font-bold text-ink/55 transition hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/5 dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <label htmlFor="diary-body" className="sr-only">
                Your diary entry
              </label>
              <textarea
                id="diary-body"
                ref={textareaRef}
                rows={8}
                maxLength={4000}
                value={draft.body}
                onChange={(event) => {
                  setDraft((current) => ({ ...current, body: event.target.value }))
                  if (error) setError('')
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'diary-error' : undefined}
                placeholder="Today was…"
                className="mt-4 w-full resize-y rounded-3xl border border-ink/10 bg-[#FFFDF8] px-4 py-3.5 text-[14.5px] font-medium leading-relaxed text-ink placeholder:text-ink/25 focus:border-[#C79BD6] focus:outline-none focus:ring-4 focus:ring-[#C79BD6]/15 dark:border-white/10 dark:bg-[#322838] dark:text-white dark:placeholder:text-white/25"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(73,54,79,0.06) 27px, rgba(73,54,79,0.06) 28px)',
                  lineHeight: '28px',
                }}
              />
              <p id="diary-error" aria-live="polite" className="mt-1.5 min-h-[1rem] text-[11.5px] font-bold text-[#B1546F] dark:text-[#FFB3C8]">
                {error}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold text-ink/30 dark:text-white/30">
                  {words} {words === 1 ? 'word' : 'words'} · {draft.body.length}/4000
                </span>
                <Button onClick={saveEntry} size="md" icon={Save}>
                  {editing ? 'Update entry' : 'Save this letter'}
                </Button>
              </div>
            </Card>

            <div className="flex items-start gap-2.5 rounded-3xl border border-[#F0DCC9] bg-[#FFF6EA]/80 px-4 py-3 dark:border-[#4A3A2C] dark:bg-[#33291F]/70">
              <Lock size={15} className="mt-0.5 shrink-0 text-[#A9764A] dark:text-[#E4B78C]" />
              <p className="text-[11.5px] font-semibold leading-relaxed text-[#84603F] dark:text-[#E9C9A6]">
                <b className="font-extrabold">Honest limits:</b> entries live in this browser&apos;s
                localStorage. Anyone using this device or browser profile could read them, and clearing
                browser data deletes them. SUMO never uploads or displays them anywhere else.
              </p>
            </div>
          </div>

          {/* Calendar + entries */}
          <div className="space-y-4">
            <Card className="dark:bg-white/[0.05]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-ink dark:text-white">
                  <CalendarDays size={16} /> Journal calendar
                </h2>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    aria-label="Previous month"
                    className="grid h-8 w-8 place-items-center rounded-full bg-ink/[0.05] text-ink/60 transition hover:bg-ink/10 hover:text-ink dark:bg-white/10 dark:text-white/60"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    aria-label="Next month"
                    className="grid h-8 w-8 place-items-center rounded-full bg-ink/[0.05] text-ink/60 transition hover:bg-ink/10 hover:text-ink dark:bg-white/10 dark:text-white/60"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
              <p className="mt-0.5 text-[11.5px] font-bold text-ink/45 dark:text-white/45" aria-live="polite">
                {monthLabel(month.year, month.month)}
              </p>

              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {WEEKDAYS.map((day, index) => (
                  <span
                    key={`${day}-${index}`}
                    className="pb-1 text-[9.5px] font-extrabold uppercase tracking-wide text-ink/30 dark:text-white/30"
                    aria-hidden="true"
                  >
                    {day}
                  </span>
                ))}
                {cells.map((iso, index) => {
                  if (!iso) return <span key={`blank-${index}`} aria-hidden="true" />
                  const count = countByDay[iso] || 0
                  const isToday = iso === todayIso
                  const isSelected = iso === selectedDay
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setSelectedDay(isSelected ? null : iso)}
                      aria-pressed={isSelected}
                      aria-label={`${formatDay(iso, { day: 'numeric', month: 'long' })}${count ? `, ${count} ${count === 1 ? 'entry' : 'entries'}` : ', no entries'}`}
                      className={`relative aspect-square rounded-xl text-[11.5px] font-extrabold transition ${
                        isSelected
                          ? 'bg-gradient-to-br from-pink to-lavender text-plum shadow-sm dark:from-[#8A5F86] dark:to-[#5E4A86] dark:text-white'
                          : count
                            ? 'bg-pink/40 text-ink/80 hover:bg-pink/70 dark:bg-white/10 dark:text-white/80'
                            : 'text-ink/45 hover:bg-white/70 dark:text-white/40 dark:hover:bg-white/10'
                      } ${isToday && !isSelected ? 'ring-2 ring-[#B87FAE]/50' : ''}`}
                    >
                      {Number(iso.slice(-2))}
                      {count > 0 ? (
                        <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#B1546F] dark:bg-[#FFC2DA]" />
                      ) : null}
                    </button>
                  )
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMonth({ year: THIS_MONTH.getFullYear(), month: THIS_MONTH.getMonth() })
                    setSelectedDay(null)
                  }}
                  className="text-[10.5px] font-extrabold text-ink/45 underline decoration-ink/20 underline-offset-2 hover:text-ink dark:text-white/45 dark:decoration-white/20"
                >
                  back to today
                </button>
                <span className="text-[10.5px] font-bold text-ink/35 dark:text-white/35">
                  {entries.length} {entries.length === 1 ? 'entry' : 'entries'} total
                </span>
              </div>
            </Card>

            <div>
              <div className="flex items-center justify-between gap-2 px-1">
                <h2 className="font-display text-base font-extrabold text-ink dark:text-white">
                  {selectedDay ? `Entries from ${formatDay(selectedDay)}` : 'Previous letters'}
                </h2>
                {selectedDay ? (
                  <button
                    type="button"
                    onClick={() => setSelectedDay(null)}
                    className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-ink/45 hover:text-ink dark:text-white/45 dark:hover:text-white"
                  >
                    <X size={11} /> clear filter
                  </button>
                ) : null}
              </div>

              <div className="mt-2 space-y-2.5">
                {visible.length === 0 ? (
                  <Card className="p-0 dark:bg-white/[0.05]">
                    <EmptyState
                      expression="thinking"
                      title={selectedDay ? 'Nothing written on this day.' : 'Your diary is a clean page.'}
                      action={
                        selectedDay ? (
                          <Button size="sm" variant="soft" onClick={() => setSelectedDay(null)}>
                            Show all entries
                          </Button>
                        ) : (
                          <Button size="sm" variant="soft" onClick={() => textareaRef.current?.focus()}>
                            Write the first one
                          </Button>
                        )
                      }
                    >
                      {selectedDay
                        ? 'That is not a failure. Some days are just lived, not documented.'
                        : 'One sentence counts. “I made it through” is a whole letter.'}
                    </EmptyState>
                  </Card>
                ) : (
                  <AnimatePresence initial={false}>
                    {visible.map((entry) => {
                      const mood = diaryMood(entry.mood)
                      const expanded = expandedId === entry.id
                      const long = entry.body.length > 260
                      return (
                        <motion.article
                          key={entry.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          className="group relative overflow-hidden rounded-3xl border border-white/75 bg-[#FFFDF8]/95 shadow-soft transition hover:shadow-lift dark:border-white/10 dark:bg-[#322838]"
                        >
                          <span
                            className="absolute inset-y-0 left-0 w-1.5"
                            style={{ backgroundColor: mood.dot }}
                            aria-hidden="true"
                          />
                          <div className="pl-5 pr-4 py-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${mood.chip} text-plum/80 dark:bg-white/10 dark:text-white/70`}>
                                  {mood.label}
                                </span>
                                <p className="text-[10.5px] font-extrabold uppercase tracking-wide text-ink/40 dark:text-white/40">
                                  {formatDay(entry.date, { day: 'numeric', month: 'short', year: 'numeric' })}
                                  {entry.updatedAt && entry.updatedAt !== entry.at ? ' · edited' : ''}
                                </p>
                              </div>
                              <div className="flex items-center gap-0.5">
                                <button
                                  type="button"
                                  onClick={() => startEdit(entry)}
                                  aria-label="Edit this entry"
                                  className="grid h-7 w-7 place-items-center rounded-full text-ink/40 transition hover:bg-ink/5 hover:text-ink dark:text-white/40 dark:hover:bg-white/10 dark:hover:text-white"
                                >
                                  <Pencil size={13} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingDelete(entry)}
                                  aria-label="Delete this entry"
                                  className="grid h-7 w-7 place-items-center rounded-full text-ink/40 transition hover:bg-[#FBE1E4] hover:text-[#A63E52] dark:text-white/40 dark:hover:bg-white/10"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                            <p
                              className={`mt-2 whitespace-pre-line text-[13px] font-medium leading-relaxed text-ink/75 dark:text-white/75 ${
                                !expanded && long ? 'line-clamp-4' : ''
                              }`}
                            >
                              {entry.body}
                            </p>
                            {long ? (
                              <button
                                type="button"
                                onClick={() => setExpandedId(expanded ? null : entry.id)}
                                className="mt-1.5 text-[10.5px] font-extrabold text-ink/45 underline decoration-ink/20 underline-offset-2 hover:text-ink dark:text-white/45 dark:decoration-white/20"
                              >
                                {expanded ? 'show less' : 'read the whole letter'}
                              </button>
                            ) : null}
                            <p className="mt-2 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink/25 dark:text-white/25">
                              {new Date(entry.at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })} · local only
                            </p>
                          </div>
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        eyebrow="Delete entry"
        title="Let this letter go?"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setPendingDelete(null)}>
              Keep it
            </Button>
            <Button variant="danger" size="sm" onClick={removeEntry} icon={Trash2}>
              Delete permanently
            </Button>
          </>
        }
      >
        <p>
          This removes the entry from this browser immediately. It cannot be undone, and there is no
          copy anywhere else.
        </p>
        {pendingDelete ? (
          <div className="mt-3 rounded-2xl border border-ink/[0.07] bg-white/70 px-3.5 py-3 dark:border-white/10 dark:bg-white/[0.06]">
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-ink/35 dark:text-white/35">
              {formatDay(pendingDelete.date)} · {diaryMood(pendingDelete.mood).label}
            </p>
            <p className="mt-1 line-clamp-3 text-[13px] font-semibold leading-relaxed text-ink/70 dark:text-white/70">
              {pendingDelete.body}
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
