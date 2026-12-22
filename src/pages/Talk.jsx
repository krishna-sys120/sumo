import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { LifeBuoy, RotateCcw, Sparkles } from 'lucide-react'
import ChatWindow from '../components/chat/ChatWindow'
import Sumo from '../components/mascot/Sumo'
import FloatingDecor from '../components/decor/FloatingDecor'
import { KEYS, read } from '../lib/storage'
import { moodById } from '../lib/content'
import { SafetyStrip } from '../components/safety/SafetyNote'
import { SUMO } from '../lib/character'

export default function Talk() {
  const checkin = useMemo(() => read(KEYS.checkin, null), [])
  const mood = checkin?.mood ? moodById(checkin.mood) : null

  return (
    <div className="relative overflow-hidden">
      <FloatingDecor variant="page" />
      <h1 className="sr-only">Talk to {SUMO.name}</h1>
      <div className="mx-auto flex h-[calc(100dvh_-_74px)] w-full max-w-6xl gap-5 px-3 pb-[80px] pt-4 sm:px-6 md:pb-4">
        {/* Sumo side panel */}
        <aside className="hidden w-[290px] shrink-0 flex-col gap-3 lg:flex">
          <div className="relative overflow-hidden rounded-4xl border border-white/70 bg-gradient-to-b from-pink/45 via-lavender/35 to-white/40 p-5 text-center shadow-soft backdrop-blur-xl dark:border-white/10 dark:from-[#4A2F44]/60 dark:via-[#3B3159]/45 dark:to-white/[0.03]">
            <span className="absolute right-4 top-4 h-2 w-2 animate-twinkle rounded-full bg-white/80" />
            <div className="mx-auto w-full max-w-[200px]">
              <Sumo expression="comforting" size={200} floating className="h-auto w-full" />
            </div>
            <p className="font-hand text-2xl leading-tight text-ink/65 dark:text-white/70">
              no advice unless you ask.
            </p>
            <p className="mx-auto mt-1 max-w-[14rem] text-[11.5px] font-bold leading-relaxed text-ink/40 dark:text-white/40">
              Sumo listens first. She is a companion, not a therapist — and she knows it.
            </p>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/60 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/40 dark:text-white/40">
              from your check-in
            </p>
            {mood ? (
              <>
                <p className="mt-1.5 font-display text-[14.5px] font-bold text-ink dark:text-white">
                  {mood.label}
                </p>
                <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-ink/50 dark:text-white/50">
                  Sumo already knows the shape of today. You never have to repeat yourself.
                </p>
                <Link
                  to="/check-in"
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-ink/60 underline decoration-ink/20 underline-offset-2 hover:text-ink dark:text-white/60 dark:decoration-white/20"
                >
                  <RotateCcw size={11} /> Change my check-in
                </Link>
              </>
            ) : (
              <>
                <p className="mt-1.5 text-[12px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
                  You skipped it — that is completely fine. You can tell Sumo as much or as little as
                  you like.
                </p>
                <Link
                  to="/check-in"
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-ink/60 underline decoration-ink/20 underline-offset-2 hover:text-ink dark:text-white/60 dark:decoration-white/20"
                >
                  <Sparkles size={11} /> Do a soft check-in
                </Link>
              </>
            )}
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink/45 dark:text-white/45">
              <LifeBuoy size={12} /> in an emergency
            </p>
            <p className="mt-1.5 text-[11.5px] font-semibold leading-relaxed text-ink/50 dark:text-white/50">
              SUMO cannot call for help. If you might hurt yourself, contact a trusted person or local
              emergency services now.
            </p>
          </div>
        </aside>

        {/* Chat */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <ChatWindow className="min-h-0 flex-1" />
          <div className="mt-1.5 hidden md:block">
            <SafetyStrip />
          </div>
        </div>
      </div>
    </div>
  )
}
