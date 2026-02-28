import type { Entry, Ratings } from '../../utils/types'
import { PosterTile } from '../Tile/Tile'
import styles from './PosterGrid.module.css'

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

export function PosterGrid({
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
      <div className={styles.wrapper}>
        <div className={styles.grid}>
          {entries.map((entry, index) => (
            <PosterTile
              key={entry.title}
              title={entry.title}
              imageUrl={entry.images['Poster Art'].url}
              index={index}
              isFavourite={favourites?.has(entry.title) ?? false}
              rating={ratings?.[entry.title]}
              onSelect={onSelect ? () => onSelect(entry) : undefined}
              onToggleFavourite={
                onToggleFavourite ? () => onToggleFavourite(entry.title) : undefined
              }
            />
          ))}
        </div>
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
