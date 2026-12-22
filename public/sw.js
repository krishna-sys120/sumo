/**
 * SUMO service worker.
 *
 * Makes the installed app open offline after the first visit, including every
 * page (Home, Talk, Calm, Diary, Wins and Download). All paths are relative to
 * the worker's folder, so the same file works at the site root (local preview)
 * and under /sumo/ (GitHub Pages).
 *
 * `scripts/build-sw.mjs` fills in the version and the list of built files at
 * build time, so every page and expression image is saved on first load.
 */
const VERSION = '__SUMO_VERSION__'

const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './sumo-favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  /* __SUMO_PRECACHE__ */
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  // Fonts and other cross-origin requests go straight to the network.
  if (url.origin !== self.location.origin) return

  // Pages: try the network first (fresh app), fall back to the cached shell.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone()
          caches.open(VERSION).then((cache) => cache.put('./index.html', copy))
          return response
        })
        .catch(() =>
          caches.match('./index.html').then((cached) => cached || caches.match('./')),
        ),
    )
    return
  }

  // Static files (scripts, styles, images): cache first, then network.
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(VERSION).then((cache) => cache.put(request, copy))
          }
          return response
        }),
    ),
  )
})
