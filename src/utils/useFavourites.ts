import { useState, useCallback } from 'react'

const STORAGE_KEY = 'demo-streaming-favourites'

function loadFavourites(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return new Set<string>(JSON.parse(raw) as string[])
  } catch {
    // ignore parse / storage errors
  }
  return new Set<string>()
}

function saveFavourites(favs: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favs]))
  } catch {
    // ignore storage errors
  }
}

interface UseFavouritesResult {
  favourites: Set<string>
  toggleFavourite: (title: string) => void
  isFavourite: (title: string) => boolean
}

export function useFavourites(): UseFavouritesResult {
  const [favourites, setFavourites] = useState<Set<string>>(loadFavourites)

  const toggleFavourite = useCallback((title: string) => {
    setFavourites((prev) => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      saveFavourites(next)
      return next
    })
  }, [])

  const isFavourite = useCallback(
    (title: string) => favourites.has(title),
    [favourites],
  )

  return { favourites, toggleFavourite, isFavourite }
}
