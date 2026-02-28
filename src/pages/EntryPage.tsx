import { useMemo } from 'react'
import { useParams, useNavigate, Link } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { RatingStars } from '../components/RatingStars/RatingStars'
import { EntryStrip } from '../components/EntryStrip/EntryStrip'
import { useAllEntries } from '../utils/useFeed'
import { useRatings } from '../utils/useRatings'
import { useHistory } from '../utils/useHistory'
import { useFavouritesContext } from '../utils/FavouritesContext'
import type { Entry } from '../utils/types'
import styles from './EntryPage.module.css'

export function EntryPage() {
  const { slug } = useParams({ from: '/entry/$slug' })
  const title = decodeURIComponent(slug)
  const navigate = useNavigate()
  const { entries: allEntries, loading } = useAllEntries()
  const { getRating, setRating } = useRatings()
  const { addToHistory } = useHistory()
  const { isFavourite, toggleFavourite } = useFavouritesContext()

  const entry = allEntries.find((e) => e.title === title) ?? null

  const relatedEntries = useMemo((): Entry[] => {
    if (!entry) return []
    return allEntries
      .filter(
        (e) =>
          e.title !== entry.title &&
          e.programType === entry.programType &&
          Math.abs(e.releaseYear - entry.releaseYear) <= 5,
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 8)
  }, [allEntries, entry])

  if (loading) {
    return (
      <PageLayout title="Loading…">
        <div className={styles.loading}>Loading…</div>
      </PageLayout>
    )
  }

  if (!entry) {
    return (
      <PageLayout title="Not Found">
        <div className={styles.notFound}>
          <h2 className={styles.notFoundHeading}>Title not found</h2>
          <p className={styles.notFoundText}>We couldn't find "{title}".</p>
          <Link to="/" className={styles.backBtn}>← Back to home</Link>
        </div>
      </PageLayout>
    )
  }

  const rating = getRating(entry.title)
  const fav = isFavourite(entry.title)

  return (
    <PageLayout title={entry.title}>
      <div className={styles.hero}>
        <img
          className={styles.poster}
          src={entry.images['Poster Art'].url}
          alt={entry.title}
          width={240}
          height={360}
        />
        <div className={styles.info}>
          <div className={styles.badges}>
            <span className={styles.badge}>
              {entry.programType === 'series' ? 'Series' : 'Movie'}
            </span>
            <span className={styles.badgeYear}>{entry.releaseYear}</span>
          </div>

          <h1 className={styles.title}>{entry.title}</h1>

          <RatingStars
            rating={rating}
            onRate={(star) => setRating(entry.title, star)}
            size="md"
          />

          <p className={styles.description}>{entry.description}</p>

          <div className={styles.actions}>
            <button
              className={`${styles.favBtn} ${fav ? styles.favBtnActive : ''}`}
              onClick={() => toggleFavourite(entry.title)}
            >
              {fav ? '♥ Saved to My List' : '♡ Add to My List'}
            </button>
            <Link to="/" className={styles.backLink}>← Back</Link>
          </div>
        </div>
      </div>

      {relatedEntries.length > 0 && (
        <EntryStrip
          heading="More like this"
          entries={relatedEntries}
          onSelect={(related) => {
            addToHistory(related.title)
            navigate({ to: '/entry/$slug', params: { slug: encodeURIComponent(related.title) } })
          }}
        />
      )}
    </PageLayout>
  )
}
