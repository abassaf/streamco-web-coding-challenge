import type { CSSProperties } from 'react'
import placeholderSrc from '../../assets/placeholder.png'
import type { StarRating } from '../../utils/types'
import { RatingStars } from '../RatingStars/RatingStars'
import styles from './Tile.module.css'

interface PosterTileProps {
  title: string
  imageUrl: string
  index?: number
  isFavourite?: boolean
  rating?: StarRating
  onSelect?: () => void
  onToggleFavourite?: () => void
}

export function PosterTile({
  title,
  imageUrl,
  index = 0,
  isFavourite = false,
  rating,
  onSelect,
  onToggleFavourite,
}: PosterTileProps) {
  const staggerStyle = {
    '--stagger-delay': `${Math.min(index * 28, 420)}ms`,
  } as CSSProperties

  return (
    <article className={styles.tile} style={staggerStyle}>
      <div className={styles.posterWrapper}>
        <button
          className={styles.posterBtn}
          onClick={onSelect}
          aria-label={`View details for ${title}`}
          tabIndex={onSelect ? 0 : -1}
        >
          <img
            className={styles.poster}
            src={imageUrl}
            alt={title}
            width={200}
            height={300}
            loading="lazy"
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).src = placeholderSrc
            }}
          />
          <div className={styles.overlay} aria-hidden="true">
            <span className={styles.overlayTitle}>{title}</span>
            {rating !== undefined && (
              <span className={styles.overlayRating}>
                <RatingStars rating={rating} size="sm" />
              </span>
            )}
          </div>
        </button>

        {onToggleFavourite !== undefined && (
          <button
            className={`${styles.heartBtn} ${isFavourite ? styles.heartBtnActive : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleFavourite() }}
            aria-label={isFavourite ? `Remove ${title} from My List` : `Add ${title} to My List`}
          >
            {isFavourite ? '♥' : '♡'}
          </button>
        )}
      </div>
      <span className={styles.title}>{title}</span>
    </article>
  )
}

interface NavTileProps {
  label: string
  linkTitle: string
  imageSrc?: string
}

export function NavTile({ label, linkTitle, imageSrc }: NavTileProps) {
  return (
    <div className={styles.navTile}>
      <div className={styles.navTileImage}>
        {imageSrc && <img src={imageSrc} alt="" />}
        <div className={styles.navTileGradient} aria-hidden="true" />
        <span className={styles.navTileLabel}>{label}</span>
      </div>
      <span className={styles.navTileTitle}>{linkTitle}</span>
    </div>
  )
}
