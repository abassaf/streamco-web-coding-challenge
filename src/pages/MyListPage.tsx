import { useState, useMemo } from 'react'
import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { PosterGrid } from '../components/PosterGrid/PosterGrid'
import { ContentControls } from '../components/ContentControls/ContentControls'
import { LoadingSpinner } from '../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage'
import { Modal } from '../components/Modal/Modal'
import { useAllEntries } from '../utils/useFeed'
import { useFavourites } from '../utils/useFavourites'
import { sortEntries } from '../utils/feed'
import type { Entry } from '../utils/types'
import styles from './MyListPage.module.css'

export function MyListPage() {
  const { sort } = useSearch({ from: '/my-list' })
  const navigate = useNavigate()
  const { entries: allEntries, loading, error } = useAllEntries()
  const { favourites, toggleFavourite, isFavourite } = useFavourites()
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null)

  const myEntries = useMemo(() => {
    const favoured = allEntries.filter((e) => favourites.has(e.title))
    return sortEntries(favoured, sort)
  }, [allEntries, favourites, sort])

  return (
    <PageLayout title="My List" count={loading ? undefined : myEntries.length}>
      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} />}

      {!loading && !error && myEntries.length === 0 && (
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

      {!loading && !error && myEntries.length > 0 && (
        <>
          <ContentControls
            q=""
            sort={sort}
            year="all"
            resultCount={myEntries.length}
            onQChange={() => {/* no search on My List */}}
            onSortChange={(v) => navigate({ to: '/my-list', search: { sort: v } })}
            onYearChange={() => {/* no year filter on My List */}}
          />
          <PosterGrid
            entries={myEntries}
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
