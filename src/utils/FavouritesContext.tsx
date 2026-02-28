import { createContext, useCallback, useContext, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { ToastItem } from './types'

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

interface FavouritesContextValue {
  favourites: Set<string>
  toggleFavourite: (title: string) => void
  isFavourite: (title: string) => boolean
  toasts: ToastItem[]
  dismissToast: (id: number) => void
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined)

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favourites, setFavourites] = useState<Set<string>>(loadFavourites)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const toastCounter = useRef(0)

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleFavourite = useCallback(
    (title: string) => {
      const wasAdded = !favourites.has(title)
      setFavourites((prev) => {
        const next = new Set(prev)
        if (next.has(title)) next.delete(title)
        else next.add(title)
        saveFavourites(next)
        return next
      })

      const id = ++toastCounter.current
      const message = wasAdded ? 'Added to My List' : 'Removed from My List'
      setToasts((prev) => [...prev, { id, message }])
      setTimeout(() => dismissToast(id), 3000)
    },
    [favourites, dismissToast],
  )

  const isFavourite = useCallback((title: string) => favourites.has(title), [favourites])

  return (
    <FavouritesContext.Provider value={{ favourites, toggleFavourite, isFavourite, toasts, dismissToast }}>
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavouritesContext(): FavouritesContextValue {
  const ctx = useContext(FavouritesContext)
  if (!ctx) throw new Error('useFavouritesContext must be used within FavouritesProvider')
  return ctx
}
