import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { fetchFeed, getEntriesByType } from '../utils/feed'
import { PosterGrid } from '../components/PosterGrid'
import type { FeedEntry } from '../types'
import './CataloguePage.css'

export function SeriesPage() {
  const [entries, setEntries] = useState<FeedEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchFeed()
      .then((all) => {
        if (!cancelled) {
          setEntries(getEntriesByType(all, 'series'))
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })
    return () => { cancelled = true }
  }, [])

  return (
    <>
      <section className="sub-header">
        <h1>Popular Series</h1>
      </section>
      <div className="catalogue">
        <Link to="/" className="catalogue-back">&larr; Back</Link>
        {loading && <p>Loading...</p>}
        {error && <p>Oops, something went wrong.</p>}
        {!loading && !error && <PosterGrid entries={entries} />}
      </div>
    </>
  )
}
