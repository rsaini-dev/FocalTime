import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    let stored: string | null

    try {
      stored = window.localStorage.getItem(key)
    } catch (error) {
      console.error(`Unable to read localStorage key "${key}".`, error)
      return initialValue
    }

    if (stored === null) return initialValue

    try {
      return JSON.parse(stored) as T
    } catch (error) {
      console.error(`Unable to parse localStorage key "${key}".`, error)
      return initialValue
    }
  })

  useEffect(() => {
    let serialized: string | undefined

    try {
      serialized = JSON.stringify(value)
    } catch (error) {
      console.error(`Unable to serialize localStorage key "${key}".`, error)
      return
    }

    if (serialized === undefined) {
      console.error(`Unable to serialize localStorage key "${key}".`)
      return
    }

    try {
      window.localStorage.setItem(key, serialized)
    } catch (error) {
      console.error(`Unable to write localStorage key "${key}".`, error)
    }
  }, [key, value])

  return [value, setValue] as const
}