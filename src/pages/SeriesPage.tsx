import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { ContentControls } from '../components/ContentControls/ContentControls'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { Modal } from '../components/Modal/Modal'
import { useFeed } from '../utils/useFeed'
import { useFavourites } from '../utils/useFavourites'
import { searchEntries, filterByYearRange, sortEntries } from '../utils/feed'
import type { Entry } from '../utils/types'

const PAGE_SIZE = 21

export function SeriesPage() {
  const { q, sort, year } = useSearch({ from: '/series' })
  const navigate = useNavigate()
  const { entries: allEntries, loading, error } = useFeed('series')
  const { favourites, toggleFavourite, isFavourite } = useFavourites()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null)

  // Reset pagination whenever filters change
  useEffect(() => { setVisibleCount(PAGE_SIZE) }, [q, sort, year])

  const filtered = useMemo(() => {
    let result = allEntries
    if (q) result = searchEntries(result, q)
    result = filterByYearRange(result, year)
    result = sortEntries(result, sort)
    return result
  }, [allEntries, q, sort, year])

  const visible   = filtered.slice(0, visibleCount)
  const hasMore   = filtered.length > visibleCount
  const remaining = filtered.length - visibleCount

  return (
    <PageLayout title="Popular Series" count={loading ? undefined : filtered.length}>
      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} />}
      {!loading && !error && (
        <>
          <ContentControls
            q={q} sort={sort} year={year}
            resultCount={filtered.length}
            onQChange={(v) => navigate({ to: '/series', search: { q: v, sort, year } })}
            onSortChange={(v) => navigate({ to: '/series', search: { q, sort: v, year } })}
            onYearChange={(v) => navigate({ to: '/series', search: { q, sort, year: v } })}
          />
          <PosterGrid
            entries={visible}
            hasMore={hasMore}
            remaining={remaining}
            onLoadMore={() => setVisibleCount((n) => n + PAGE_SIZE)}
            onSelect={setSelectedEntry}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
          />
        </>
      )}

      {selectedEntry && (
        <Modal
          entry={selectedEntry}
          isFavourite={isFavourite(selectedEntry.title)}
          onToggleFavourite={() => toggleFavourite(selectedEntry.title)}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </PageLayout>
  )
}
