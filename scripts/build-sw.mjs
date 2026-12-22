/**
 * Finishes dist/sw.js after `vite build`.
 *
 * Every built file (scripts, styles, images) is added to the service worker's
 * precache list, so pages that are opened later — Talk, Calm, Diary, Wins and
 * Download — also work offline after a single visit to Home. A new content
 * hash becomes the cache version, which drops the old cache on activation.
 */
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const swPath = join(dist, 'sw.js')

const EXTENSIONS = new Set(['.html', '.js', '.css', '.json', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.ico', '.woff2'])

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const files = walk(dist)
  .map((full) => './' + relative(dist, full).split(sep).join('/'))
  .filter((rel) => EXTENSIONS.has(extname(rel)))
  .filter((rel) => rel !== './sw.js' && rel !== './404.html' && rel !== './download/index.html')
  .sort()

if (!files.includes('./index.html')) {
  console.error('build-sw: dist/index.html not found. Run vite build first.')
  process.exit(1)
}

const hash = createHash('sha256').update(files.join('\n')).digest('hex').slice(0, 8)
const list = files.map((file) => `  '${file}',`).join('\n')

let sw = readFileSync(swPath, 'utf8')
if (!sw.includes('__SUMO_VERSION__') || !sw.includes('/* __SUMO_PRECACHE__ */')) {
  console.error('build-sw: public/sw.js is missing the version or precache placeholder.')
  process.exit(1)
}

sw = sw.replace('__SUMO_VERSION__', `sumo-${hash}`).replace('/* __SUMO_PRECACHE__ */', list)
writeFileSync(swPath, sw)
console.log(`Service worker precaches ${files.length} files as sumo-${hash}`)
