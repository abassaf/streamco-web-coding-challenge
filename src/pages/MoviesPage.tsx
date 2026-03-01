import { Link } from '@tanstack/react-router'
import { useFeed } from '../hooks/useFeed'
import { useTitle } from '../hooks/useTitle'
import { PosterGrid } from '../components/PosterGrid'
import { ErrorMessage } from '../components/ErrorMessage'
import './CataloguePage.css'

export function MoviesPage() {
  useTitle('Popular Movies — DEMO Streaming')
  const { entries, loading, error, retry } = useFeed('movie')

  return (
    <>
      <section className="sub-header">
        <h1>Popular Movies</h1>
      </section>
      <div className="catalogue">
        <Link to="/" className="catalogue-back">&larr; Back</Link>
        {loading && <p>Loading...</p>}
        {error && <ErrorMessage onRetry={retry} />}
        {!loading && !error && <PosterGrid entries={entries} />}
      </div>
    </>
  )
}
