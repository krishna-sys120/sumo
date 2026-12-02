/**
 * Local-first storage helpers.
 *
 * Everything SUMO remembers lives in this browser's localStorage — not on a
 * server. Data is namespaced so future versions can migrate safely.
 * NOTE: localStorage is not encrypted. Anything saved here is readable by
 * anyone with access to this browser profile or device.
 */

export const PREFIX = 'sumo.v1.'

export const KEYS = {
  theme: 'theme',
  sound: 'sound',
  checkin: 'checkin',
  chat: 'chat',
  journal: 'journal',
  wins: 'wins',
  gratitude: 'gratitude',
  memory: 'memory',
  doodle: 'doodle',
  comfortSeen: 'comfort-seen',
}

export const fullKey = (key) => `${PREFIX}${key}`

export function read(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(fullKey(key))
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function write(key, value) {
  if (typeof window === 'undefined') return false
  try {
    window.localStorage.setItem(fullKey(key), JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function remove(key) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(fullKey(key))
  } catch {
    /* storage may be blocked (private mode / quota) — UI still works in memory */
  }
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function storageAvailable() {
  try {
    const probe = `${PREFIX}probe`
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}
