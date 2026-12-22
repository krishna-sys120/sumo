/**
 * Fails when the character doc, the character module and the copy drift apart.
 * Run with `bun run check:character`; the production build runs it first.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { EXPRESSION_IDS, EXPRESSIONS, PALETTE, SUMO } from '../src/lib/character.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const doc = readFileSync(join(root, 'SUMO_CHARACTER.md'), 'utf8')
const copy = readFileSync(join(root, 'src/lib/content.js'), 'utf8')

const errors = []
const expect = (condition, message) => {
  if (!condition) errors.push(message)
}

// Identity
expect(doc.includes(SUMO.oneLiner), 'one-line definition is missing or changed')
expect(doc.includes(`| Name | ${SUMO.name}`), `name "${SUMO.name}" is missing from the identity table`)
expect(doc.includes(`| Age | ${SUMO.age}`), `age ${SUMO.age} is missing`)
expect(doc.includes('| Pronouns | she / her |'), 'pronouns are missing')
expect(doc.includes(`| Origin | ${SUMO.origin}`), `origin "${SUMO.origin}" is missing`)

// Palette — the core colours listed in the doc must match the module.
const docPalette = ['skin', 'skinShade', 'hair', 'glasses', 'blush', 'sweater', 'cream', 'scrunchie', 'balm']
for (const key of docPalette) {
  expect(doc.includes(`\`${PALETTE[key]}\``), `palette.${key} (${PALETTE[key]}) is missing from the doc`)
}

// Expressions
for (const expression of EXPRESSIONS) {
  expect(doc.includes(`| ${expression.label} |`), `expression "${expression.label}" is missing from the doc`)
}

// Every expression needs its rendered art frame.
for (const id of EXPRESSION_IDS) {
  expect(
    existsSync(join(root, 'src/assets/sumo', `${id}.jpg`)),
    `rendered art is missing: src/assets/sumo/${id}.jpg`,
  )
}

// Copy must only use expressions that exist.
const mappings = [...copy.matchAll(/\bsumo:\s*'([^']+)'/g)].map((match) => match[1])
expect(mappings.length > 0, 'no mood-to-expression mappings found in content.js')
for (const id of mappings) {
  expect(EXPRESSION_IDS.includes(id), `content.js maps a mood to unknown expression "${id}"`)
}

if (errors.length > 0) {
  console.error('Character definition is out of sync:')
  for (const error of errors) console.error(` - ${error}`)
  console.error('Update SUMO_CHARACTER.md, src/lib/character.js and the copy together.')
  process.exit(1)
}

console.log(
  `Character in sync: ${SUMO.name} · ${EXPRESSIONS.length} expressions · ${docPalette.length} palette colors`,
)
