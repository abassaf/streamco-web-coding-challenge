import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { useFeed } from '../utils/useFeed'

export function SeriesPage() {
  const { entries, loading, error } = useFeed('series')

  return (
    <PageLayout title="Popular Series" count={loading ? undefined : entries.length}>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <PosterGrid entries={entries} />}
    </PageLayout>
  )
}
