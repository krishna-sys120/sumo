/**
 * Future AI integration point — deliberately disabled by default.
 *
 * Security: never put an API key in this file or anywhere under src/.
 * If you connect a model, run a small backend (Cloudflare Worker, Express,
 * FastAPI…) that holds the key, and set VITE_SUMO_API_URL to that endpoint.
 * This client only sends conversation text to that endpoint; it never holds
 * credentials.
 *
 * Expected contract:
 *   POST {VITE_SUMO_API_URL}
 *   body: { messages: [{ role: 'user' | 'assistant', content: string }] }
 *   200:  { text: string, expression?: 'happy'|'concerned'|'sleepy'|'excited'|'comforting'|'thinking', chips?: string[] }
 */

const endpoint = import.meta.env.VITE_SUMO_API_URL

export const remoteAIEnabled = Boolean(endpoint)

export const engineLabel = remoteAIEnabled
  ? 'Connected backend'
  : 'Local companion engine · not an AI model'

export async function requestCompanionReply(messages) {
  if (!endpoint) return null
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ messages }),
    })
    if (!res.ok) return null
    const data = await res.json()
    if (!data || typeof data.text !== 'string' || !data.text.trim()) return null
    return {
      text: data.text.trim(),
      expression: data.expression || 'comforting',
      chips: Array.isArray(data.chips) ? data.chips.slice(0, 4) : [],
      id: 'remote',
    }
  } catch {
    // Network / backend problems fall back to the local engine without drama.
    return null
  }
}
