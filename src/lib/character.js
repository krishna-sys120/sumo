/**
 * SUMO — canonical character module.
 *
 * Single source of truth for Sumo's identity, palette and expressions.
 * The avatar, labels and copy import from here. `SUMO_CHARACTER.md` mirrors
 * these values, and `bun run check:character` fails if the two drift apart.
 */

export const SUMO = {
  name: 'Sumo',
  appName: 'SUMO',
  pronouns: 'she/her',
  age: 19,
  origin: 'Indian',
  role: 'Emotional companion',
  archetype: 'The best friend who sits with you on the kitchen floor at 1am',
  tagline: 'Feelings, together',
  oneLiner:
    'Sumo is a pocket-sized, 3D-rendered Indian girl who sits with you in heavy feelings — a warm best friend, not a therapist.',
}

/**
 * Core character colours, sampled from the 3D renders.
 * The renders are the visible surface; these values keep the docs, the
 * favicon and the UI accents on the same palette.
 */
export const PALETTE = {
  skin: '#E8B08C',
  skinLight: '#F6CBB0',
  skinShade: '#C98F6C',
  blush: '#EE8E8A',
  hair: '#3B2418',
  hairLight: '#6B4A34',
  hairDark: '#22150F',
  glasses: '#2A1710',
  sweater: '#6E1F2E',
  sweaterLight: '#8E3245',
  sweaterDark: '#4A1220',
  scrunchie: '#7C2439',
  balm: '#4A2B1C',
  cream: '#F4E7D6',
}

export const EXPRESSIONS = [
  { id: 'happy', label: 'Happy', hint: 'warm welcoming smile' },
  { id: 'concerned', label: 'Concerned', hint: 'soft, steady empathy' },
  { id: 'sleepy', label: 'Sleepy', hint: 'eyes closed, calm' },
  { id: 'excited', label: 'Excited', hint: 'bright open smile' },
  { id: 'comforting', label: 'Comforting', hint: 'playful wink' },
  { id: 'thinking', label: 'Thinking', hint: 'curious head tilt' },
]

export const EXPRESSION_IDS = EXPRESSIONS.map((expression) => expression.id)

export const DEFAULT_EXPRESSION = 'happy'

export const isExpression = (value) => EXPRESSION_IDS.includes(value)

export const expressionLabel = (id) =>
  EXPRESSIONS.find((expression) => expression.id === id)?.label ?? 'Happy'
