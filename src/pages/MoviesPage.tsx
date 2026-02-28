import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { useFeed } from '../utils/useFeed'

export function MoviesPage() {
  const { entries, loading, error } = useFeed('movie')

  return (
    <PageLayout title="Popular Movies" count={loading ? undefined : entries.length}>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <PosterGrid entries={entries} />}
    </PageLayout>
  )
}
