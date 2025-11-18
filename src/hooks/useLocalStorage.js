import { useEffect, useState } from 'react'

// Sync state with localStorage under a given key
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (e) {
      console.warn('Failed to read localStorage for', key, e)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn('Failed to write localStorage for', key, e)
    }
  }, [key, value])

  return [value, setValue]
}
