/**
 * Keeps the browser's install prompt so the download page can offer a real
 * "Install" button instead of only written steps.
 */
let promptEvent = null
const listeners = new Set()

const notify = () => listeners.forEach((listener) => listener())

export function initPwa() {
  if (typeof window === 'undefined') return
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    promptEvent = event
    notify()
  })
  window.addEventListener('appinstalled', () => {
    promptEvent = null
    notify()
  })
}

export const canInstall = () => Boolean(promptEvent)

export function onInstallChange(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export async function promptInstall() {
  if (!promptEvent) return false
  promptEvent.prompt()
  const choice = await promptEvent.userChoice
  promptEvent = null
  notify()
  return choice?.outcome === 'accepted'
}
