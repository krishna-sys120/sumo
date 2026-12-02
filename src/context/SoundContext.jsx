import { createContext, useCallback, useContext, useRef } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { KEYS } from '../lib/storage'

const SoundContext = createContext(null)

/** Soft, synthesised UI tones — no audio files, no external assets. */
const TONES = {
  tap: { notes: [660], duration: 0.07, type: 'sine', gain: 0.03 },
  pop: { notes: [523.25, 783.99], duration: 0.1, type: 'sine', gain: 0.035 },
  chime: { notes: [659.25, 880], duration: 0.18, type: 'sine', gain: 0.032 },
  success: { notes: [523.25, 659.25, 783.99], duration: 0.16, type: 'sine', gain: 0.035 },
  reveal: { notes: [440, 587.33, 880], duration: 0.12, type: 'triangle', gain: 0.025 },
  breathe: { notes: [329.63, 392], duration: 0.5, type: 'sine', gain: 0.02 },
}

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useLocalStorage(KEYS.sound, false)
  const audioRef = useRef(null)

  const play = useCallback(
    (kind = 'tap') => {
      if (!enabled || typeof window === 'undefined') return
      const tone = TONES[kind] || TONES.tap
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext
        if (!Ctx) return
        if (!audioRef.current) audioRef.current = new Ctx()
        const ctx = audioRef.current
        if (ctx.state === 'suspended') ctx.resume()
        const now = ctx.currentTime
        tone.notes.forEach((freq, index) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = tone.type
          osc.frequency.value = freq
          const start = now + index * (tone.duration * 0.7)
          gain.gain.setValueAtTime(0.0001, start)
          gain.gain.exponentialRampToValueAtTime(tone.gain, start + 0.02)
          gain.gain.exponentialRampToValueAtTime(0.0001, start + tone.duration)
          osc.connect(gain).connect(ctx.destination)
          osc.start(start)
          osc.stop(start + tone.duration + 0.03)
        })
      } catch {
        // Audio is a nice-to-have; silence is a valid fallback.
      }
    },
    [enabled],
  )

  return (
    <SoundContext.Provider
      value={{
        enabled,
        soundsOn: enabled,
        toggleSound: () => {
          setEnabled((v) => !v)
        },
        setEnabled,
        play,
      }}
    >
      {children}
    </SoundContext.Provider>
  )
}

export function useSound() {
  const ctx = useContext(SoundContext)
  if (!ctx) throw new Error('useSound must be used inside SoundProvider')
  return ctx
}
