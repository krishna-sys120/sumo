import { useId } from 'react'
import { HeartPulse, LifeBuoy, PhoneCall, ShieldAlert } from 'lucide-react'
import Modal from '../ui/Modal'
import { helplines } from '../../lib/content'

export default function SafetyModal({ open, onClose }) {
  const headingId = useId()
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Emotional safety"
      title="If things feel unsafe right now"
      maxWidth="max-w-xl"
    >
      <p id={headingId} className="text-[14.5px] leading-relaxed text-ink/75 dark:text-white/75">
        SUMO is a supportive companion, not a therapist, doctor or emergency service. She can sit with
        you and help you slow down, but she cannot assess risk or keep you safe. For anything urgent,
        please reach a real human — that is not an overreaction.
      </p>

      <div className="mt-5 space-y-2.5">
        {helplines.map((line) => (
          <div
            key={`${line.region}-${line.name}`}
            className="flex flex-wrap items-start justify-between gap-2 rounded-2xl border border-ink/[0.07] bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-extrabold text-ink dark:text-white">
                {line.name}
                <span className="ml-2 rounded-full bg-ink/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink/50 dark:bg-white/10 dark:text-white/50">
                  {line.region}
                </span>
              </p>
              <p className="mt-0.5 text-xs font-semibold text-ink/55 dark:text-white/55">{line.detail}</p>
            </div>
            <a
              href={`tel:${line.contact.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-plum/[0.07] px-3 py-1.5 text-[12.5px] font-extrabold text-ink transition hover:bg-plum/10 dark:bg-white/10 dark:text-white"
            >
              <PhoneCall size={13} />
              {line.contact}
            </a>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-2 rounded-2xl bg-[#FFF3E6] px-4 py-3.5 text-[13.5px] leading-relaxed text-[#7A4B2A] dark:bg-[#3D2E22] dark:text-[#FFDCBA]">
        <p className="flex items-start gap-2 font-bold">
          <ShieldAlert size={16} className="mt-0.5 shrink-0" />
          If you might act on thoughts of harming yourself:
        </p>
        <p>
          Tell someone nearby, move away from anything you could use to hurt yourself, and call your
          local emergency number or go to the nearest emergency department. You deserve real-time
          human care — not an app.
        </p>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs font-semibold leading-relaxed text-ink/50 dark:text-white/50">
        <LifeBuoy size={14} className="mt-0.5 shrink-0" />
        Numbers vary by region and can change. If a number does not connect, search “crisis line” plus
        your country, or ask someone you trust to help you call.
        <HeartPulse size={14} className="mt-0.5 shrink-0" />
      </p>
    </Modal>
  )
}

/** Always-visible, low-drama safety line + a way to reach the modal. */
export function SafetyStrip({ onOpen, className = '' }) {
  return (
    <p
      className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11.5px] font-semibold leading-relaxed text-ink/45 dark:text-white/45 ${className}`}
    >
      <span>SUMO is emotional support, not therapy or emergency care.</span>
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className="rounded-full underline decoration-ink/25 underline-offset-2 transition hover:text-ink/75 dark:decoration-white/25 dark:hover:text-white/75"
        >
          Get urgent help
        </button>
      ) : null}
    </p>
  )
}
