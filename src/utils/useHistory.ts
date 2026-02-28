import { useState } from 'react'

const LS_KEY = 'demo-streaming-history'
const MAX_HISTORY = 12

function load(): string[] {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useHistory() {
  const [history, setHistory] = useState<string[]>(load)

  const addToHistory = (title: string) => {
    setHistory((prev) => {
      const filtered = prev.filter((t) => t !== title)
      const next = [title, ...filtered].slice(0, MAX_HISTORY)
      localStorage.setItem(LS_KEY, JSON.stringify(next))
      return next
    })
  }

  return { history, addToHistory }
}
