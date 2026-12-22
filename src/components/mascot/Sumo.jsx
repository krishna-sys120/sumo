import { PALETTE, SUMO, expressionLabel, isExpression } from '../../lib/character'
import happyArt from '../../assets/sumo/happy.jpg'
import concernedArt from '../../assets/sumo/concerned.jpg'
import sleepyArt from '../../assets/sumo/sleepy.jpg'
import excitedArt from '../../assets/sumo/excited.jpg'
import comfortingArt from '../../assets/sumo/comforting.jpg'
import thinkingArt from '../../assets/sumo/thinking.jpg'

/**
 * SUMO — the assistant avatar.
 *
 * A fully rendered 3D character: chubby soft square-oval face, dark-brown
 * hair in a high ponytail with a burgundy scrunchie, oversized
 * chocolate-brown spectacles, a deep-burgundy oversized sweatshirt and a
 * chocolate lip balm in one hand.
 *
 * Each expression is one frame of the same render session, so she stays the
 * same person on every screen. Identity, palette and expressions come from
 * src/lib/character.js. Do not hard-code them here.
 */

const ART = {
  happy: happyArt,
  concerned: concernedArt,
  sleepy: sleepyArt,
  excited: excitedArt,
  comforting: comfortingArt,
  thinking: thinkingArt,
}

const FRAME_RADIUS = '2rem'

/**
 * The full portrait, with gentle idle life: a slow head sway, soft breathing
 * and a natural blink. The blink borrows the closed-eye frame (`sleepy`), so
 * every expression keeps its own artwork. Pass `blink={false}` on small
 * crops where a blink would not show.
 */
export default function Sumo({
  expression = 'happy',
  size = 320,
  className = '',
  floating = false,
  blink = true,
  title,
  style,
}) {
  const mood = isExpression(expression) ? expression : 'happy'
  const canBlink = blink && mood !== 'sleepy'

  return (
    <div
      className={`relative isolate overflow-hidden bg-cream ring-1 ring-plum/10 ${
        floating ? 'sumo-float' : ''
      } ${className}`}
      style={{
        width: size,
        maxWidth: '100%',
        aspectRatio: '4 / 5',
        borderRadius: FRAME_RADIUS,
        boxShadow: '0 26px 60px -28px rgba(64, 34, 26, 0.45)',
        ...style,
      }}
    >
      <div className="sumo-sway absolute inset-0">
        <div className="sumo-breathe absolute inset-0">
          <img
            src={ART[mood]}
            alt={title || `${SUMO.name} looking ${expressionLabel(mood).toLowerCase()}`}
            width={880}
            height={1184}
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover object-[50%_18%]"
          />
          {canBlink && (
            <img
              src={ART.sleepy}
              alt=""
              aria-hidden="true"
              width={880}
              height={1184}
              draggable={false}
              className="sumo-blink-soft absolute inset-0 h-full w-full select-none object-cover object-[50%_18%] opacity-0"
            />
          )}
        </div>
      </div>
      <span
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35"
        style={{ borderRadius: FRAME_RADIUS }}
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2A1710]/18 to-transparent" />
    </div>
  )
}

/** Compact face-only avatar for headers, nav and chat bubbles. */
export function SumoAvatar({ expression = 'happy', size = 44, className = '', ring = true }) {
  const mood = isExpression(expression) ? expression : 'happy'

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-cream ${
        ring ? 'ring-2 ring-white/70 dark:ring-white/15' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={ART[mood]}
        alt=""
        draggable={false}
        className="h-full w-full scale-[1.08] select-none object-cover object-[50%_20%]"
      />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />
    </span>
  )
}

/** Palette helpers for screens that tint UI around the artwork. */
export const MASCOT_COLORS = PALETTE
