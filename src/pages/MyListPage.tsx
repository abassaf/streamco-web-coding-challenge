import { useState, useMemo, useCallback } from 'react'
import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { ListView } from '../components/ListView/ListView'
import { ContentControls } from '../components/ContentControls/ContentControls'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { Modal } from '../components/Modal/Modal'
import { useAllEntries } from '../utils/useFeed'
import { useFavouritesContext } from '../utils/FavouritesContext'
import { useViewMode } from '../utils/useViewMode'
import { useRatings } from '../utils/useRatings'
import { useHistory } from '../utils/useHistory'
import { searchEntries, filterByYearRange, sortEntries } from '../utils/feed'
import type { Entry } from '../utils/types'
import styles from './MyListPage.module.css'

export function MyListPage() {
  const { q, sort, year } = useSearch({ from: '/my-list' })
  const navigate = useNavigate()
  const { entries: allEntries, loading, error } = useAllEntries()
  const { favourites, toggleFavourite, isFavourite } = useFavouritesContext()
  const [viewMode, setViewMode] = useViewMode()
  const { ratings, setRating, getRating } = useRatings()
  const { addToHistory } = useHistory()
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null)

  const openEntry = (entry: Entry) => {
    addToHistory(entry.title)
    setSelectedEntry(entry)
  }

  const hasFavourites = useMemo(
    () => allEntries.some((e) => favourites.has(e.title)),
    [allEntries, favourites],
  )

  const myEntries = useMemo(() => {
    let result = allEntries.filter((e) => favourites.has(e.title))
    if (q) result = searchEntries(result, q)
    result = filterByYearRange(result, year)
    return sortEntries(result, sort, ratings)
  }, [allEntries, favourites, q, sort, year, ratings])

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
    if (myEntries.length === 0) return
    openEntry(myEntries[Math.floor(Math.random() * myEntries.length)])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myEntries])

  return (
    <PageLayout title="My List" count={loading ? undefined : myEntries.length}>
      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} />}

      {!loading && !error && !hasFavourites && (
        <div className={styles.empty}>
          <div className={styles.emptyCard}>
            <span className={styles.emptyIcon}>🎬</span>
            <h2 className={styles.emptyHeading}>Your list is empty</h2>
            <p className={styles.emptyText}>
              Save series and movies by clicking the heart on any poster.
            </p>
            <div className={styles.browseLinks}>
              <Link to="/series" search={{ q: '', sort: 'az', year: 'all' }} className={styles.browseLink}>Browse Series</Link>
              <Link to="/movies" search={{ q: '', sort: 'az', year: 'all' }} className={styles.browseLink}>Browse Movies</Link>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && hasFavourites && (
        <>
          <ContentControls
            q={q}
            sort={sort}
            year={year}
            resultCount={myEntries.length}
            onQChange={(v) => navigate({ to: '/my-list', search: { q: v, sort, year } })}
            onSortChange={(v) => navigate({ to: '/my-list', search: { q, sort: v, year } })}
            onYearChange={(v) => navigate({ to: '/my-list', search: { q, sort, year: v } })}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onSurprise={handleSurprise}
          />
          {viewMode === 'grid' ? (
            <PosterGrid
              entries={myEntries}
              onSelect={openEntry}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              ratings={ratings}
            />
          ) : (
            <ListView
              entries={myEntries}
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
