import { useId } from 'react'

/**
 * SUMO — the mascot.
 *
 * Hand-drawn vector character (no external assets, no emoji) shared by every
 * screen so she stays visually identical everywhere.
 *
 * Character: cute Indian girl, rounded-square face with a soft jawline, big
 * expressive eyes, oversized rounded spectacles, thick jet-black hair in a
 * full rounded fringe with a high ponytail tied by a deep burgundy scrunchie,
 * burgundy oversized sweatshirt, and a chocolate Lakmé lip balm tube in one
 * hand. Her bindi is intentionally omitted because the full fringe covers her
 * forehead.
 */

const EXPRESSIONS = ['happy', 'concerned', 'sleepy', 'excited', 'comforting', 'thinking']

const SKIN = '#F6C9A8'
const SKIN_SHADE = '#E7AE8B'
const HAIR = '#1E1922'
const PLUM = '#49364F'
const BLUSH = '#FF9FBE'
const CREAM_CUFF = '#F8E9ED'

/** Four-point sparkle path. */
function sparkle(cx, cy, r) {
  const k = r * 0.34
  return `M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`
}

export default function Sumo({
  expression = 'happy',
  size = 320,
  className = '',
  wave = false,
  blink = true,
  floating = false,
  sparkles = true,
  title,
  style,
}) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const mood = EXPRESSIONS.includes(expression) ? expression : 'happy'

  const smilingEyes = mood === 'sleepy'
  const irisShift =
    mood === 'thinking' ? { x: 3, y: -3 } : mood === 'concerned' ? { x: 0, y: 1.5 } : { x: 0, y: 0 }

  return (
    <svg
      viewBox="0 0 340 400"
      width={size}
      height={size * (400 / 340)}
      role="img"
      aria-label={title || `Sumo, the SUMO mascot, looking ${mood}`}
      className={`${floating ? 'sumo-float' : ''} ${className}`}
      style={{ overflow: 'visible', ...style }}
    >
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FBD8BC" />
          <stop offset="58%" stopColor={SKIN} />
          <stop offset="100%" stopColor="#EBB593" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#3B323E" />
          <stop offset="45%" stopColor={HAIR} />
          <stop offset="100%" stopColor="#100D12" />
        </linearGradient>
        <linearGradient id={`${uid}-sweater`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#A63E57" />
          <stop offset="45%" stopColor="#8A2C45" />
          <stop offset="100%" stopColor="#651C31" />
        </linearGradient>
        <linearGradient id={`${uid}-sleeve`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#AC465E" />
          <stop offset="100%" stopColor="#7A2438" />
        </linearGradient>
        <linearGradient id={`${uid}-balm`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C5340" />
          <stop offset="45%" stopColor="#5B3A2B" />
          <stop offset="100%" stopColor="#3C261B" />
        </linearGradient>
        <linearGradient id={`${uid}-lens`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={`${uid}-blush`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={BLUSH} stopOpacity="0.72" />
          <stop offset="100%" stopColor={BLUSH} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE0EF" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#E7DEFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E7DEFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft aura */}
      <ellipse cx="170" cy="200" rx="160" ry="176" fill={`url(#${uid}-glow)`} />

      {/* Ground shadow */}
      <ellipse cx="170" cy="384" rx="98" ry="15" fill={PLUM} opacity="0.14" />

      {/* ---------- Body ---------- */}
      <g>
        {/* Waving arm (viewer's left) */}
        <g className={wave ? 'sumo-wave-arm' : undefined}>
          <line x1="116" y1="296" x2="50" y2="196" stroke={`url(#${uid}-sleeve)`} strokeWidth="48" strokeLinecap="round" />
          <line x1="62" y1="212" x2="50" y2="196" stroke={CREAM_CUFF} strokeWidth="46" strokeLinecap="round" />
          <circle cx="38" cy="178" r="18" fill={`url(#${uid}-skin)`} />
          <ellipse cx="23" cy="163" rx="6.5" ry="9.5" fill={SKIN} transform="rotate(-34 23 163)" />
          <ellipse cx="37" cy="153" rx="6" ry="10" fill={SKIN} transform="rotate(-12 37 153)" />
          <ellipse cx="51" cy="155" rx="5.6" ry="9" fill={SKIN} transform="rotate(8 51 155)" />
          <path d="M28 170q9 6 16 2" stroke={SKIN_SHADE} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>

        {/* Sweatshirt torso */}
        <path
          d="M170 260c-24 0-43 7-59 19-25 18-41 48-47 82-3 17 6 27 23 27h166c17 0 26-10 23-27-6-34-22-64-47-82-16-12-35-19-59-19Z"
          fill={`url(#${uid}-sweater)`}
        />
        {/* Collar */}
        <path
          d="M146 264c6 12 14 18 24 18s18-6 24-18c-4-4-12-6-24-6s-20 2-24 6Z"
          fill={CREAM_CUFF}
          opacity="0.95"
        />
        <path d="M146 264c6 12 14 18 24 18s18-6 24-18" fill="none" stroke="#E4BFC9" strokeWidth="3" strokeLinecap="round" />
        {/* Ribbed hem */}
        <path d="M82 366h176c1 12-4 22-20 22H102c-16 0-21-10-20-22Z" fill="#5A1829" opacity="0.9" />
        <g stroke="#D08D9E" strokeWidth="2.5" strokeLinecap="round" opacity="0.75">
          <path d="M96 368v18" />
          <path d="M120 368v18" />
          <path d="M144 368v18" />
          <path d="M170 368v18" />
          <path d="M196 368v18" />
          <path d="M220 368v18" />
          <path d="M244 368v18" />
        </g>
        {/* Little heart patch */}
        <path
          d="M206 310c-5-6-14-4-16 3-2 8 8 14 16 19 8-5 18-11 16-19-2-7-11-9-16-3Z"
          fill="#FFC2D8"
          opacity="0.95"
        />

        {/* Right arm holding the lip balm */}
        <g>
          <line x1="232" y1="300" x2="266" y2="342" stroke={`url(#${uid}-sleeve)`} strokeWidth="46" strokeLinecap="round" />
          <line x1="256" y1="330" x2="266" y2="342" stroke={CREAM_CUFF} strokeWidth="44" strokeLinecap="round" />
          <circle cx="278" cy="352" r="17" fill={`url(#${uid}-skin)`} />
          {/* Chocolate Lakmé lip balm tube */}
          <g transform="rotate(-24 292 344)">
            <rect x="277" y="310" width="30" height="60" rx="11" fill={`url(#${uid}-balm)`} stroke="#3A2318" strokeWidth="1.6" />
            <rect x="275" y="303" width="34" height="13" rx="6.5" fill="#2F1D15" />
            <rect x="280" y="306.5" width="24" height="3.5" rx="1.75" fill="#6E4A36" opacity="0.75" />
            <rect x="280.4" y="329" width="24" height="23" rx="5" fill="#F8EBDD" />
            <text
              x="292.4"
              y="345.2"
              textAnchor="middle"
              fontFamily="Baloo 2, Nunito, sans-serif"
              fontSize="7.4"
              fontWeight="700"
              letterSpacing="-0.15"
              textLength="21.5"
              lengthAdjust="spacingAndGlyphs"
              fill="#40271C"
            >
              Lakmé
            </text>
            <ellipse cx="292" cy="368" rx="10" ry="2.6" fill="#7A5240" opacity="0.8" />
          </g>
        </g>
      </g>

      {/* ---------- Neck ---------- */}
      <rect x="152" y="238" width="36" height="32" rx="14" fill={SKIN_SHADE} />

      {/* ---------- Head ---------- */}
      <g>
        {/* Thick high ponytail falling past her shoulder */}
        <path
          d="M246 76C286 44 332 64 334 108c2 46-18 92-46 124-8 10-24 8-30-4 4-30 8-62 2-90-4-26-6-42-14-62Z"
          fill={`url(#${uid}-hair)`}
        />
        <path
          d="M266 100c12 32 6 68-10 96 20-14 32-44 30-76-1-14-6-26-12-36Z"
          fill="#4E4352"
          opacity="0.55"
        />
        <path d="M292 126c6 32-2 62-16 88" stroke="#6E5C74" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.4" />
        <path d="M286 150c2 22-2 42-12 60" stroke="#0E0B10" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />

        {/* Hair combed back neatly over the head */}
        <path
          d="M170 30c-60 0-98 30-98 88 0 24 4 44 11 60 3 7 14 7 17 0 4-9 6-19 6-30 20 11 40 16 64 16s44-5 64-16c0 11 2 21 6 30 3 7 14 7 17 0 7-16 11-36 11-60 0-58-38-88-98-88Z"
          fill={`url(#${uid}-hair)`}
        />

        {/* Ears */}
        <ellipse cx="86" cy="176" rx="10" ry="14" fill={SKIN} />
        <ellipse cx="254" cy="176" rx="10" ry="14" fill={SKIN} />
        <path d="M86 172q4 4 0 8" stroke={SKIN_SHADE} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M254 172q-4 4 0 8" stroke={SKIN_SHADE} strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Face — rounded square with a slightly defined jawline */}
        <path
          d="M170 54c-52 0-84 24-84 72v34c0 22 5 40 15 54 12 17 37 30 69 30s57-13 69-30c10-14 15-32 15-54v-34c0-48-32-72-84-72Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Soft cheek / jaw shading */}
        <path
          d="M104 208c8 22 30 38 66 38s58-16 66-38c-6 26-31 44-66 44s-60-18-66-44Z"
          fill={SKIN_SHADE}
          opacity="0.16"
        />

        {/* Blush */}
        <ellipse cx="112" cy="214" rx="22" ry="13" fill={`url(#${uid}-blush)`} />
        <ellipse cx="228" cy="214" rx="22" ry="13" fill={`url(#${uid}-blush)`} />

        {/* Full, rounded fringe covering the whole forehead */}
        <path
          d="M91 154C88 88 120 48 176 48C230 48 253 92 249 154C240 143 230 139 216 138C202 138 186 140 168 142C150 144 132 145 114 147C102 149 96 151 91 154Z"
          fill={`url(#${uid}-hair)`}
        />
        {/* Soft face-framing strands */}
        <path
          d="M96 136c-4 18-4 38 0 56 1 6 8 7 10 1 3-8 3-18 2-27-1-11-5-21-12-30Z"
          fill={`url(#${uid}-hair)`}
        />
        <path
          d="M244 136c4 18 4 38 0 56-1 6-8 7-10 1-3-8-3-18-2-27 1-11 5-21 12-30Z"
          fill={`url(#${uid}-hair)`}
        />
        {/* Hair shine */}
        <path d="M116 76c18-14 40-21 64-21 22 0 41 6 56 18" stroke="#6F5E76" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.3" />
        <path d="M140 66c16-6 34-8 52-5" stroke="#6F5E76" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.25" />
        <path d="M124 110c14-12 32-18 52-19" stroke="#6F5E76" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.2" />
        {/* Soft strand layers in the fringe */}
        <g stroke="#6E5D74" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.4">
          <path d="M118 96c8-18 22-32 40-39" />
          <path d="M142 72c10-8 22-13 34-15" />
          <path d="M204 64c10 4 18 11 23 21" />
          <path d="M114 121c11-3 24-5 38-5" />
          <path d="M186 121c9-2 18-2 27 0" />
          <path d="M128 84c6-10 14-18 24-23" />
          <path d="M214 84c7 5 12 12 15 20" />
        </g>
        <path d="M112 144c18-2 38-3 58-3 18 0 36 1 56 3" stroke="#7A6880" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.22" />
        {/* Soft side-part groove */}
        <path d="M228 58c-8 16-14 34-16 52" stroke="#0D0A0F" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M235 63c-6 16-11 32-12 48" stroke="#6F5E76" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.28" />

        {/* Deep burgundy fabric scrunchie at the base of the ponytail */}
        <g transform="translate(10 16) rotate(-40 262 90)">
          <ellipse cx="262" cy="94" rx="27" ry="19" fill="#3A0C17" opacity="0.35" />
          <path
            d="M236 88C233 81 237 76 244 74c4-6 11-7 16-4 6-4 13-1 16 4 7 2 11 8 10 14 4 7-1 12-7 14-3 6-10 8-16 5-6 3-13 0-16-5-7-2-10-7-11-14Z"
            fill="#72182B"
          />
          <g fill="#8B2239">
            <ellipse cx="246" cy="75" rx="6.5" ry="4.8" />
            <ellipse cx="261" cy="69" rx="6.5" ry="4.8" />
            <ellipse cx="277" cy="75" rx="6.5" ry="4.8" />
            <ellipse cx="283" cy="92" rx="5" ry="6.5" />
            <ellipse cx="272" cy="104" rx="6.5" ry="4.8" />
            <ellipse cx="251" cy="101" rx="6" ry="5" />
          </g>
          <path d="M243 79c5-5 13-7 19-5 6 1 11 5 14 10-7-4-14-5-20-4-5 2-9 3-13 3Z" fill="#93263D" opacity="0.85" />
          <path d="M250 101c6 4 14 4 20 0 4-3 6-6 7-10-1 7-5 12-11 14-6 2-12 1-16-4Z" fill="#4E0F1C" opacity="0.5" />
          <ellipse cx="262" cy="90" rx="10.5" ry="7.5" fill="#171217" />
          <path d="M256 88c4-2 8-1 11 2" stroke="#3F3545" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
          <path d="M244 79c5-5 12-8 19-8" stroke="#C26A7C" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4" />
          <g stroke="#B64A61" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5">
            <path d="M246 84c3-4 7-6 11-6" />
            <path d="M272 81c3 2 5 5 6 8" />
            <path d="M276 97c-1 3-3 5-6 7" />
            <path d="M250 99c3 1 5 2 8 2" />
          </g>
          <g stroke="#4C0F1C" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.45">
            <path d="M248 86c-1 5 0 9 3 12" />
            <path d="M274 88c0 4-1 7-3 10" />
            <path d="M261 82c-1 4-1 7 0 10" />
          </g>
        </g>


        {/* Eyebrows */}
        <g stroke={HAIR} strokeWidth="5" strokeLinecap="round" fill="none">
          {mood === 'concerned' ? (
            <>
              <path d="M108 140c9-7 21-8 32-4" />
              <path d="M200 136c11-4 23-3 32 4" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <path d="M108 136c10-5 22-5 32-1" />
              <path d="M200 132c8-7 20-7 30-2" />
            </>
          ) : mood === 'excited' ? (
            <>
              <path d="M106 132c11-8 24-8 35-1" />
              <path d="M199 131c11-7 24-7 35 1" />
            </>
          ) : (
            <>
              <path d="M108 138c10-6 22-6 32-1" />
              <path d="M200 137c10-5 22-5 32 1" />
            </>
          )}
        </g>

        {/* Eyes */}
        <g
          className={blink && !smilingEyes ? 'sumo-eyes sumo-blink' : 'sumo-eyes'}
          style={{ filter: 'drop-shadow(0 3px 6px rgba(73,54,79,0.10))' }}
        >
          {smilingEyes ? (
            <g stroke={HAIR} strokeWidth="5.5" strokeLinecap="round" fill="none">
              <path d="M112 180q15 -12 30 0" />
              <path d="M198 180q15 -12 30 0" />
            </g>
          ) : (
            <>
              <ellipse cx="127" cy="177" rx="19" ry="19.5" fill="#FFFDFB" />
              <ellipse cx="213" cy="177" rx="19" ry="19.5" fill="#FFFDFB" />
              <g>
                <ellipse cx={127 + irisShift.x} cy={179 + irisShift.y} rx="11.5" ry="12.5" fill="#3B2A3E" />
                <ellipse cx={213 + irisShift.x} cy={179 + irisShift.y} rx="11.5" ry="12.5" fill="#3B2A3E" />
                <circle cx={127 + irisShift.x} cy={179 + irisShift.y} r="5.8" fill="#20161F" />
                <circle cx={213 + irisShift.x} cy={179 + irisShift.y} r="5.8" fill="#20161F" />
                <circle cx={122 + irisShift.x} cy={172 + irisShift.y} r="4.4" fill="#FFFFFF" />
                <circle cx={208 + irisShift.x} cy={172 + irisShift.y} r="4.4" fill="#FFFFFF" />
                <circle cx={132 + irisShift.x} cy={185 + irisShift.y} r="2.1" fill="#FFFFFF" opacity="0.85" />
                <circle cx={218 + irisShift.x} cy={185 + irisShift.y} r="2.1" fill="#FFFFFF" opacity="0.85" />
              </g>
            </>
          )}
        </g>

        {/* Oversized rounded spectacles */}
        <g>
          <rect
            x="94"
            y="148"
            width="66"
            height="56"
            rx="21"
            fill={`url(#${uid}-lens)`}
            stroke={PLUM}
            strokeWidth="6.5"
          />
          <rect
            x="180"
            y="148"
            width="66"
            height="56"
            rx="21"
            fill={`url(#${uid}-lens)`}
            stroke={PLUM}
            strokeWidth="6.5"
          />
          <path d="M160 173c6-4 14-4 20 0" stroke={PLUM} strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <path d="M94 170l-10 2" stroke={PLUM} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M246 170l10 2" stroke={PLUM} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M106 162c5-6 12-9 19-9" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.6" fill="none" />
          <path d="M192 153c7 0 14 3 19 9" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.6" fill="none" />
        </g>

        {/* Nose */}
        <path d="M168 201c3 3 7 3 10 0" stroke={SKIN_SHADE} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85" />

        {/* Mouth */}
        <g>
          {mood === 'excited' && (
            <>
              <path d="M146 216c6 20 42 20 48 0-16 6-32 6-48 0Z" fill="#8A4356" />
              <path d="M152 220c4 14 32 14 36 0-12 5-24 5-36 0Z" fill="#FF9DB8" />
              <path d="M148 217c14 5 30 5 44 0" stroke="#C9707F" strokeWidth="2" fill="none" opacity="0.6" />
            </>
          )}
          {mood === 'concerned' && (
            <path d="M155 227c5-7 10-7 15 0s10 7 15 0" stroke="#7A4351" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          )}
          {mood === 'sleepy' && (
            <>
              <ellipse cx="170" cy="227" rx="7" ry="8.5" fill="#8A4356" />
              <ellipse cx="170" cy="231" rx="4" ry="3.2" fill="#FF9DB8" opacity="0.9" />
            </>
          )}
          {mood === 'thinking' && (
            <path d="M161 226c5 5 13 5 18 0" stroke="#7A4351" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          )}
          {(mood === 'happy' || mood === 'comforting') && (
            <>
              <path d="M152 219c6 13 30 13 36 0" stroke="#7A4351" strokeWidth="4.6" strokeLinecap="round" fill="none" />
              <path d="M160 228c4 3 16 3 20 0" stroke="#D98C9C" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
            </>
          )}
        </g>

        {/* Expression extras */}
        {mood === 'concerned' && (
          <g>
            <ellipse cx="112" cy="205" rx="5" ry="7" fill="#A7D9F5" opacity="0.9" />
            <path d="M112 198c3 4 4 5 4 7a4 4 0 1 1-8 0c0-2 1-3 4-7Z" fill="#A7D9F5" />
            <ellipse cx="112" cy="206" rx="2" ry="2.6" fill="#FFFFFF" opacity="0.8" />
          </g>
        )}
        {mood === 'sleepy' && (
          <g fill="#A98BC4" fontFamily="Baloo 2, Nunito, sans-serif" fontWeight="700">
            <text x="288" y="58" fontSize="26">z</text>
            <text x="304" y="38" fontSize="19">z</text>
            <text x="316" y="20" fontSize="14">z</text>
          </g>
        )}
        {mood === 'thinking' && (
          <g fill="#FFFFFF" stroke="#D5C9E4" strokeWidth="2">
            <circle cx="296" cy="56" r="13" />
            <circle cx="280" cy="34" r="8" />
            <circle cx="268" cy="16" r="5.5" />
          </g>
        )}
        {mood === 'comforting' && (
          <g className="animate-floaty">
            <path
              d="M296 46c-6-8-18-5-20 4-3 10 10 18 20 24 10-6 23-14 20-24-2-9-14-12-20-4Z"
              fill="#FFB3CE"
              opacity="0.95"
            />
            <path d="M286 54c2-3 6-3 8 0" stroke="#FFF7FB" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
          </g>
        )}
        {mood === 'excited' && (
          <g fill="#FFC46B">
            <path className="animate-twinkle" d={sparkle(300, 44, 14)} />
            <path className="animate-twinkle" style={{ animationDelay: '0.8s' }} d={sparkle(56, 150, 11)} />
            <path className="animate-twinkle" style={{ animationDelay: '1.4s' }} d={sparkle(76, 70, 8)} />
          </g>
        )}
        {mood === 'happy' && sparkles && (
          <g fill="#FFD6E7">
            <path className="animate-twinkle" d={sparkle(296, 42, 10)} />
            <path className="animate-twinkle" style={{ animationDelay: '1.2s' }} d={sparkle(44, 118, 8)} />
          </g>
        )}

        {/* Chin highlight */}
        <ellipse cx="170" cy="240" rx="22" ry="6" fill="#FFFFFF" opacity="0.14" />
      </g>
    </svg>
  )
}

/** Compact face-only avatar for headers, nav and chat bubbles. */
export function SumoAvatar({ expression = 'happy', size = 44, className = '', ring = true }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-pink/80 to-lavender/80 ${
        ring ? 'ring-2 ring-white/70 dark:ring-white/15' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Sumo
        expression={expression}
        size={size * 1.55}
        blink={false}
        sparkles={false}
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{ transform: `translate(-50%, -6%)` }}
        title=""
      />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />
    </span>
  )
}
