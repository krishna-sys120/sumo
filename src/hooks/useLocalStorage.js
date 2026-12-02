import { useCallback, useEffect, useRef, useState } from 'react'
import { fullKey, read, write } from '../lib/storage'

/**
 * useLocalStorage — state that survives reloads, and stays in sync when the
 * user has the app open in more than one tab.
 */
export function useLocalStorage(key, initialValue) {
  const initialRef = useRef(initialValue)
  const [value, setValue] = useState(() => read(key, initialRef.current))

  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        write(key, resolved)
        return resolved
      })
    },
    [key],
  )

  useEffect(() => {
    const storageKey = fullKey(key)
    const onStorage = (event) => {
      if (event.key !== storageKey) return
      setValue(read(key, initialRef.current))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  return [value, set]
}
