import { useEffect, useState } from 'react'

// A small custom hook that behaves like useState, but saves the value in
// localStorage and reads it back on the next visit.
// 1. useState with a function: the saved value is read once, on the first render.
// 2. useEffect: every time the value changes, it is written back to localStorage.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
