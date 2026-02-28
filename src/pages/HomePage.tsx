import { useState, useMemo } from 'react'
import { Link } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { NavTile } from '../components/Tile/Tile'
import { EntryStrip } from '../components/EntryStrip/EntryStrip'
import { Modal } from '../components/Modal/Modal'
import { useAllEntries } from '../utils/useFeed'
import { useHistory } from '../utils/useHistory'
import { useRatings } from '../utils/useRatings'
import { useFavouritesContext } from '../utils/FavouritesContext'
import type { Entry } from '../utils/types'
import styles from './HomePage.module.css'

export function HomePage() {
  const { entries: allEntries } = useAllEntries()
  const { history, addToHistory } = useHistory()
  const { setRating, getRating } = useRatings()
  const { isFavourite, toggleFavourite } = useFavouritesContext()
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null)

  const historyEntries = useMemo(
    () =>
      history
        .map((title) => allEntries.find((e) => e.title === title))
        .filter((e): e is Entry => e !== undefined),
    [history, allEntries],
  )

  const openEntry = (entry: Entry) => {
    addToHistory(entry.title)
    setSelectedEntry(entry)
  }

  return (
    <PageLayout title="Popular Titles">
      {historyEntries.length > 0 && (
        <EntryStrip
          heading="Continue Browsing"
          entries={historyEntries}
          onSelect={openEntry}
        />
      )}
      <section className={styles.hero} aria-label="Browse content">
        <p className={styles.eyebrow}>Browse</p>
        <h2 className={styles.heading}>What do you want to watch?</h2>
        <div className={styles.tiles}>
          <Link to="/series" search={{ q: '', sort: 'az', year: 'all' }} style={{ textDecoration: 'none' }}>
            <NavTile label="SERIES" linkTitle="Popular Series" />
          </Link>
          <Link to="/movies" search={{ q: '', sort: 'az', year: 'all' }} style={{ textDecoration: 'none' }}>
            <NavTile label="MOVIES" linkTitle="Popular Movies" />
          </Link>
        </div>
      </section>

      {selectedEntry && (
        <Modal
          entry={selectedEntry}
          isFavourite={isFavourite(selectedEntry.title)}
          onToggleFavourite={() => toggleFavourite(selectedEntry.title)}
          onClose={() => setSelectedEntry(null)}
          rating={getRating(selectedEntry.title)}
          onRate={(star) => setRating(selectedEntry.title, star)}
        />
      )}
    </PageLayout>
  )
}
