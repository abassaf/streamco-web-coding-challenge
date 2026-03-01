import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useFeed } from '../hooks/useFeed'
import { useTitle } from '../hooks/useTitle'
import { PosterGrid } from '../components/PosterGrid'
import { SearchInput } from '../components/SearchInput'
import { ErrorMessage } from '../components/ErrorMessage'
import './CataloguePage.css'

export function SeriesPage() {
  useTitle('Popular Series — DEMO Streaming')
  const [search, setSearch] = useState('')
  const { entries, loading, error, retry } = useFeed('series', search)

  return (
    <>
      <section className="sub-header">
        <h1>Popular Series</h1>
      </section>
      <div className="catalogue-content">
        <Link to="/" className="back-link">&larr; Back</Link>
        <SearchInput value={search} onChange={setSearch} />
        {loading && <p>Loading...</p>}
        {error && <ErrorMessage onRetry={retry} />}
        {!loading && !error && <PosterGrid entries={entries} />}
      </div>
    </>
  )
}
