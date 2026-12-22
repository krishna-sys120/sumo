import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Info, LifeBuoy, PhoneCall, RotateCcw, ShieldAlert } from 'lucide-react'
import Sumo, { SumoAvatar } from '../mascot/Sumo'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import SafetyModal from '../safety/SafetyNote'
import { KEYS, read, uid, write } from '../../lib/storage'
import { OPENING_MESSAGE, generateReply } from '../../lib/sumoEngine'
import { engineLabel, requestCompanionReply } from '../../lib/aiClient'
import { moodById, helplines } from '../../lib/content'
import { useSound } from '../../context/SoundContext'
import { useToast } from '../../context/ToastContext'

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))
const clock = (at) =>
  new Date(at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })

function makeOpening() {
  const checkin = read(KEYS.checkin, null)
  const mood = checkin?.mood ? moodById(checkin.mood) : null
  if (mood) {
    return {
      ...OPENING_MESSAGE,
      id: uid(),
      role: 'assistant',
      at: Date.now(),
      text: `You checked in earlier and said “${mood.label.toLowerCase()}”. You don't have to still feel that way — and if you do, that's allowed too.\n\nWhat's happening right now, bestie?`,
    }
  }
  return { ...OPENING_MESSAGE, id: uid(), role: 'assistant', at: Date.now() }
}

export default function ChatWindow({ className = '' }) {
  const [messages, setMessages] = useState(() => {
    const stored = read(KEYS.chat, null)
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.filter((m) => m && typeof m.text === 'string' && (m.role === 'user' || m.role === 'assistant'))
    }
    return [makeOpening()]
  })
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [safetyOpen, setSafetyOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [lastCrisis, setLastCrisis] = useState(false)
  const scrollRef = useRef(null)
  const mounted = useRef(true)
  const inputRef = useRef(null)
  const { play } = useSound()
  const { notify } = useToast()
  const reduceMotion = useReducedMotion()

  const checkin = useMemo(() => read(KEYS.checkin, null), [])
  const latestAssistant = [...messages].reverse().find((m) => m.role === 'assistant')
  const expression = latestAssistant?.expression || 'comforting'
  const chips = latestAssistant?.chips?.length ? latestAssistant.chips : OPENING_MESSAGE.chips

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    write(KEYS.chat, messages.slice(-80))
  }, [messages])

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [messages.length, typing, reduceMotion])

  const sendMessage = useCallback(
    async (raw) => {
      const text = String(raw || '').trim().slice(0, 1200)
      if (!text || typing) return
      const isFirstReply = messages.filter((m) => m.role === 'assistant').length <= 1
      const userMessage = { id: uid(), role: 'user', text, at: Date.now() }
      const history = [...messages, userMessage]
      setMessages(history)
      setDraft('')
      setTyping(true)
      setLastCrisis(false)
      play('tap')

      const remote = await requestCompanionReply(
        history.map((m) => ({ role: m.role, content: m.text })).slice(-14),
      )
      const replyData =
        remote ||
        generateReply(text, {
          checkin: checkin?.completedAt ? checkin : null,
          isFirstReply,
        })

      await wait(Math.min(900 + replyData.text.length * 6, 2300))
      if (!mounted.current) return

      setMessages((current) => [
        ...current,
        {
          id: uid(),
          role: 'assistant',
          text: replyData.text,
          expression: replyData.expression,
          chips: replyData.chips || [],
          crisis: Boolean(replyData.crisis),
          at: Date.now(),
        },
      ])
      setTyping(false)
      play('chime')
      if (replyData.crisis) {
        setLastCrisis(true)
        setSafetyOpen(true)
      }
    },
    [messages, typing, checkin, play],
  )

  const handleSubmit = (event) => {
    event?.preventDefault()
    sendMessage(draft)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage(draft)
    }
  }

  const resetChat = () => {
    const fresh = [makeOpening()]
    setMessages(fresh)
    setLastCrisis(false)
    setResetOpen(false)
    notify({ tone: 'success', title: 'Fresh page.', message: 'A clean conversation, same couch.' })
  }

  return (
    <div
      className={`flex min-h-0 flex-col overflow-hidden rounded-4xl border border-white/70 bg-white/65 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.055] ${className}`}
    >
      {/* Conversation header */}
      <div className="flex items-center gap-3 border-b border-ink/[0.06] bg-white/60 px-3.5 py-3 sm:px-4 dark:border-white/10 dark:bg-white/[0.04]">
        <button
          type="button"
          onClick={() => setSafetyOpen(true)}
          className="relative shrink-0 rounded-full transition hover:scale-105"
          aria-label="Open crisis and support resources"
          title="Crisis and support resources"
        >
          <SumoAvatar expression={expression} size={46} />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#7FD3A2] dark:border-[#2E2538]" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[16px] font-extrabold leading-none text-ink dark:text-white">Sumo</h2>
            <span className="rounded-full bg-ink/[0.05] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-ink/45 dark:bg-white/10 dark:text-white/45">
              companion
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-ink/45 dark:text-white/45">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7FD3A2] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5FBE86]" />
            </span>
            {typing ? 'typing, with feeling…' : 'here with you'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setResetOpen(true)}
          aria-label="Start a fresh conversation"
          title="Fresh conversation"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white/70 text-ink/50 transition hover:rotate-[-40deg] hover:text-ink dark:border-white/10 dark:bg-white/10 dark:text-white/50 dark:hover:text-white"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation with Sumo"
        className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-5 sm:py-5"
      >
        <div className="flex min-h-full flex-col justify-end space-y-3.5">
        {messages.map((message) =>
          message.role === 'user' ? (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="flex justify-end"
            >
              <div className="max-w-[85%] sm:max-w-[75%]">
                <div className="rounded-3xl rounded-br-lg bg-gradient-to-br from-[#FFD6E7] to-[#DCD6FF] px-4 py-2.5 text-[14.5px] font-semibold leading-relaxed text-plum shadow-sm dark:from-[#6B4468] dark:to-[#51406F] dark:text-white">
                  <p className="whitespace-pre-line">{message.text}</p>
                </div>
                <p className="mt-1 pr-1 text-right text-[10px] font-bold uppercase tracking-wide text-ink/30 dark:text-white/30">
                  {clock(message.at)}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-2"
            >
              <SumoAvatar expression={message.expression || 'comforting'} size={30} ring={false} className="mb-4" />
              <div className="max-w-[87%] sm:max-w-[78%]">
                <div className="rounded-3xl rounded-bl-lg border border-white/80 bg-white/90 px-4 py-2.5 text-[14.5px] font-semibold leading-relaxed text-ink shadow-[0_8px_22px_-16px_rgba(73,54,79,0.5)] dark:border-white/10 dark:bg-[#372B44] dark:text-[#F8EDF5]">
                  <p className="whitespace-pre-line">{message.text}</p>
                  {message.crisis ? (
                    <div className="mt-3 rounded-2xl border border-[#F3C3CA] bg-[#FFF3F4] p-3 dark:border-[#6B3C46] dark:bg-[#3D2830]">
                      <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#A63E52] dark:text-[#FFC2CE]">
                        <ShieldAlert size={13} /> Real human help, right now
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {helplines.slice(0, 4).map((line) => (
                          <a
                            key={`${line.region}-${line.name}`}
                            href={`tel:${line.contact.replace(/[^+\d]/g, '')}`}
                            className="flex items-center justify-between gap-2 rounded-xl bg-white/80 px-2.5 py-1.5 text-[11.5px] font-bold text-[#7C3242] transition hover:bg-white dark:bg-white/10 dark:text-[#FFD9E0]"
                          >
                            <span>
                              {line.name}
                              <span className="ml-1 font-semibold opacity-60">· {line.region}</span>
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1">
                              <PhoneCall size={11} /> {line.contact}
                            </span>
                          </a>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSafetyOpen(true)}
                        className="mt-2 text-[11px] font-extrabold text-[#A63E52] underline underline-offset-2 dark:text-[#FFC2CE]"
                      >
                        See all crisis resources
                      </button>
                    </div>
                  ) : null}
                </div>
                <p className="mb-1 mt-1 pl-1 text-[10px] font-bold uppercase tracking-wide text-ink/30 dark:text-white/30">
                  {clock(message.at)}
                </p>
              </div>
            </motion.div>
          ),
        )}

        <AnimatePresence>
          {typing ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-end gap-2"
              role="status"
              aria-label="Sumo is typing"
            >
              <SumoAvatar expression="thinking" size={30} ring={false} className="mb-1" />
              <div className="flex items-center gap-1.5 rounded-3xl rounded-bl-lg border border-white/80 bg-white/90 px-4 py-3.5 dark:border-white/10 dark:bg-[#372B44]">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-[#B98EC7] dark:bg-[#E2C6EE]"
                    animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-ink/[0.06] bg-white/55 px-3 pb-3 pt-2.5 sm:px-4 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="no-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
          {chips.slice(0, 5).map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              disabled={typing}
              className="shrink-0 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[11.5px] font-bold text-ink/65 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink disabled:opacity-50 dark:border-white/10 dark:bg-white/10 dark:text-white/65 dark:hover:text-white"
            >
              {chip}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <label htmlFor="sumo-message" className="sr-only">
            Write a message to Sumo
          </label>
          <textarea
            id="sumo-message"
            ref={inputRef}
            rows={1}
            value={draft}
            maxLength={1200}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell Sumo anything…"
            className="max-h-32 min-h-[46px] flex-1 resize-none rounded-3xl border border-ink/10 bg-white/85 px-4 py-3 text-[14.5px] font-semibold text-ink placeholder:text-ink/35 focus:border-[#C79BD6] focus:outline-none focus:ring-4 focus:ring-[#C79BD6]/15 dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-white/30"
          />
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label="Send message"
            className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FFC9DE] to-[#C9BDF5] text-plum shadow-[0_10px_24px_-10px_rgba(170,110,160,0.9)] transition hover:-translate-y-0.5 hover:shadow-lift active:scale-95 disabled:pointer-events-none disabled:opacity-40 dark:from-[#8A5F86] dark:to-[#5E4A86] dark:text-white"
          >
            <ArrowUp size={19} strokeWidth={2.8} />
          </button>
        </form>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
          <p className="inline-flex items-center gap-1 text-[10px] font-bold text-ink/35 dark:text-white/35">
            <Info size={10.5} />
            {engineLabel} · responses are pre-written
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSafetyOpen(true)}
              className="inline-flex items-center gap-1 text-[10px] font-extrabold text-ink/45 underline decoration-ink/20 underline-offset-2 transition hover:text-ink/75 dark:text-white/45 dark:decoration-white/20 dark:hover:text-white/75"
            >
              <LifeBuoy size={10.5} /> Urgent help
            </button>
            <span className="text-[10px] font-bold text-ink/25 dark:text-white/25">
              {draft.length}/1200
            </span>
          </div>
        </div>
      </div>

      <SafetyModal open={safetyOpen} onClose={() => setSafetyOpen(false)} />

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        eyebrow="Fresh start"
        title="Clear this conversation?"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setResetOpen(false)}>
              Keep it
            </Button>
            <Button variant="danger" size="sm" onClick={resetChat}>
              Clear conversation
            </Button>
          </>
        }
      >
        <p>
          This removes the messages saved in this browser and starts a new conversation. Your diary,
          check-in and little wins are not affected.
        </p>
        <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-lavender/30 px-3.5 py-2.5 dark:bg-white/[0.06]">
          <Sumo expression="thinking" size={54} />
          <p className="text-[12.5px] font-semibold leading-snug text-ink/60 dark:text-white/60">
            You can always come back. There is no streak to lose.
          </p>
        </div>
      </Modal>
    </div>
  )
}
