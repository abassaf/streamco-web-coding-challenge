import { useState, useEffect } from 'react'
import type { Entry, ProgramType } from './types'
import { fetchFeed, filterAndSortEntries } from './feed'

interface UseFeedResult {
  entries: Entry[]
  loading: boolean
  error: string | null
}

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
          setEntries(filterAndSortEntries(allEntries, programType))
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
