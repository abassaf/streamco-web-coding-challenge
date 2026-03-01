import { useState, useEffect, useCallback, useMemo } from 'react'
import type { FeedEntry } from '../types'
import { fetchFeed, getEntriesByType } from '../utils/feed'

interface UseFeedResult {
  entries: FeedEntry[]
  loading: boolean
  error: string | null
  retry: () => void
}

export function useFeed(type: 'series' | 'movie', search = ''): UseFeedResult {
  const [allEntries, setAllEntries] = useState<FeedEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setLoading(true)
    setError(null)
    setAllEntries([])
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    fetchFeed()
      .then((all) => {
        if (!cancelled) {
          setAllEntries(all)
          setLoading(false)
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [type, attempt])

  const entries = useMemo(
    () => getEntriesByType(allEntries, type, search),
    [allEntries, type, search],
  )

  return { entries, loading, error, retry }
}
