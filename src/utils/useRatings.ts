import { useState } from 'react'
import type { Ratings, StarRating } from './types'

const LS_KEY = 'demo-streaming-ratings'

function load(): Ratings {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? (JSON.parse(raw) as Ratings) : {}
  } catch {
    return {}
  }
}

export function useRatings() {
  const [ratings, setRatings] = useState<Ratings>(load)

  const setRating = (title: string, star: StarRating) => {
    setRatings((prev) => {
      const next = { ...prev, [title]: star }
      localStorage.setItem(LS_KEY, JSON.stringify(next))
      return next
    })
  }

  const getRating = (title: string): StarRating | undefined => ratings[title]

  return { ratings, setRating, getRating }
}
