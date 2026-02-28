import type { Entry, Ratings } from '../../utils/types'
import { RatingStars } from '../RatingStars/RatingStars'
import styles from './ListView.module.css'

interface Props {
  entries: Entry[]
  hasMore?: boolean
  remaining?: number
  onLoadMore?: () => void
  onSelect?: (entry: Entry) => void
  favourites?: Set<string>
  onToggleFavourite?: (title: string) => void
  ratings?: Ratings
}

export function ListView({
  entries,
  hasMore = false,
  remaining = 0,
  onLoadMore,
  onSelect,
  favourites,
  onToggleFavourite,
  ratings,
}: Props) {
  if (entries.length === 0) {
    return <p className={styles.empty}>No titles found matching your filters.</p>
  }

  return (
    <>
      <div className={styles.list}>
        {entries.map((entry, index) => {
          const isFav = favourites?.has(entry.title) ?? false
          const entryRating = ratings?.[entry.title]
          return (
            <div
              key={entry.title}
              className={styles.row}
              style={{ '--stagger-delay': `${Math.min(index * 28, 420)}ms` } as React.CSSProperties}
            >
              <button
                className={styles.rowMain}
                onClick={() => onSelect?.(entry)}
                aria-label={`View details for ${entry.title}`}
              >
                <img
                  className={styles.thumb}
                  src={entry.images['Poster Art'].url}
                  alt=""
                  width={80}
                  height={120}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.onerror = null
                    target.src = '/placeholder.png'
                  }}
                />
                <div className={styles.info}>
                  <div className={styles.meta}>
                    <span className={styles.badge}>{entry.programType === 'series' ? 'Series' : 'Movie'}</span>
                    <span className={styles.year}>{entry.releaseYear}</span>
                    {entryRating !== undefined && (
                      <RatingStars rating={entryRating} size="sm" />
                    )}
                  </div>
                  <p className={styles.title}>{entry.title}</p>
                  <p className={styles.description}>{entry.description}</p>
                </div>
              </button>
              {onToggleFavourite && (
                <button
                  className={`${styles.heartBtn} ${isFav ? styles.heartBtnActive : ''}`}
                  onClick={() => onToggleFavourite(entry.title)}
                  aria-label={isFav ? `Remove ${entry.title} from My List` : `Add ${entry.title} to My List`}
                  aria-pressed={isFav}
                >
                  {isFav ? '♥' : '♡'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {hasMore && onLoadMore && (
        <div className={styles.loadMoreArea}>
          <button className={styles.loadMoreBtn} onClick={onLoadMore}>
            Load more
          </button>
          <span className={styles.remainingCount}>
            {remaining} more {remaining === 1 ? 'title' : 'titles'}
          </span>
        </div>
      )}
    </>
  )
}
