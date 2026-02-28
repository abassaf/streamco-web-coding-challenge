import { useState, useEffect } from 'react'
import type { Entry, ProgramType } from './types'
import { fetchFeed, getEntriesByType } from './feed'

interface UseFeedResult {
  entries: Entry[]
  loading: boolean
  error: string | null
}

// Returns entries filtered by programType + releaseYear >= 2010 only.
// Search, sort, and pagination are handled at the UI layer.
export function useFeed(programType: ProgramType): UseFeedResult {
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchFeed()
      .then((allEntries) => {
        if (!cancelled) {
          setEntries(getEntriesByType(allEntries, programType))
          setLoading(false)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load data')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [programType])

  return { entries, loading, error }
}

// Returns ALL entries (both types) — used by MyListPage.
export function useAllEntries(): UseFeedResult {
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchFeed()
      .then((allEntries) => {
        if (!cancelled) {
          setEntries(allEntries)
          setLoading(false)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load data')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { entries, loading, error }
}
