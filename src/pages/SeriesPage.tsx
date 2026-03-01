import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useFeed } from '../hooks/useFeed'
import { useDebounce } from '../hooks/useDebounce'
import { useTitle } from '../hooks/useTitle'
import { PosterGrid } from '../components/PosterGrid'
import { SearchInput } from '../components/SearchInput'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage'
import './CataloguePage.css'

export function SeriesPage() {
  useTitle('Popular Series — DEMO Streaming')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const { entries, loading, error, retry } = useFeed('series', debouncedSearch)

  return (
    <>
      <section className="sub-header">
        <h1>Popular Series</h1>
      </section>
      <div className="catalogue-content">
        <Link to="/" className="back-link">&larr; Back</Link>
        <SearchInput value={search} onChange={setSearch} />
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage onRetry={retry} />}
        {!loading && !error && entries.length === 0 && (
          <p className="no-results">No series found for &ldquo;{debouncedSearch}&rdquo;</p>
        )}
        {!loading && !error && entries.length > 0 && <PosterGrid entries={entries} />}
      </div>
    </>
  )
}
