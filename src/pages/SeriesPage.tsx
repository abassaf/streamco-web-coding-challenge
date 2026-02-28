import { useState, useMemo, useEffect, useCallback } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { ListView } from '../components/ListView/ListView'
import { ContentControls } from '../components/ContentControls/ContentControls'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { Modal } from '../components/Modal/Modal'
import { useFeed } from '../utils/useFeed'
import { useFavouritesContext } from '../utils/FavouritesContext'
import { useViewMode } from '../utils/useViewMode'
import { useRatings } from '../utils/useRatings'
import { useHistory } from '../utils/useHistory'
import { searchEntries, filterByYearRange, sortEntries } from '../utils/feed'
import type { Entry } from '../utils/types'

const PAGE_SIZE = 21

export function SeriesPage() {
  const { q, sort, year } = useSearch({ from: '/series' })
  const navigate = useNavigate()
  const { entries: allEntries, loading, error } = useFeed('series')
  const { favourites, toggleFavourite, isFavourite } = useFavouritesContext()
  const [viewMode, setViewMode] = useViewMode()
  const { ratings, setRating, getRating } = useRatings()
  const { addToHistory } = useHistory()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null)

  const openEntry = (entry: Entry) => {
    addToHistory(entry.title)
    setSelectedEntry(entry)
  }

  useEffect(() => { setVisibleCount(PAGE_SIZE) }, [q, sort, year])

  const filtered = useMemo(() => {
    let result = allEntries
    if (q) result = searchEntries(result, q)
    result = filterByYearRange(result, year)
    result = sortEntries(result, sort, ratings)
    return result
  }, [allEntries, q, sort, year, ratings])

  const visible   = filtered.slice(0, visibleCount)
  const hasMore   = filtered.length > visibleCount
  const remaining = filtered.length - visibleCount

  const relatedEntries = useMemo((): Entry[] => {
    if (!selectedEntry) return []
    return allEntries
      .filter(
        (e) =>
          e.title !== selectedEntry.title &&
          e.programType === selectedEntry.programType &&
          Math.abs(e.releaseYear - selectedEntry.releaseYear) <= 5,
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 6)
  }, [allEntries, selectedEntry])

  const handleSurprise = useCallback(() => {
    if (filtered.length === 0) return
    openEntry(filtered[Math.floor(Math.random() * filtered.length)])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered])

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
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onSurprise={handleSurprise}
          />
          {viewMode === 'grid' ? (
            <PosterGrid
              entries={visible}
              hasMore={hasMore}
              remaining={remaining}
              onLoadMore={() => setVisibleCount((n) => n + PAGE_SIZE)}
              onSelect={openEntry}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              ratings={ratings}
            />
          ) : (
            <ListView
              entries={visible}
              hasMore={hasMore}
              remaining={remaining}
              onLoadMore={() => setVisibleCount((n) => n + PAGE_SIZE)}
              onSelect={openEntry}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              ratings={ratings}
            />
          )}
        </>
      )}

      {selectedEntry && (
        <Modal
          entry={selectedEntry}
          isFavourite={isFavourite(selectedEntry.title)}
          onToggleFavourite={() => toggleFavourite(selectedEntry.title)}
          onClose={() => setSelectedEntry(null)}
          relatedEntries={relatedEntries}
          onSelectRelated={openEntry}
          rating={getRating(selectedEntry.title)}
          onRate={(star) => setRating(selectedEntry.title, star)}
        />
      )}
    </PageLayout>
  )
}
