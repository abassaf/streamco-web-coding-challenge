import type { StarRating } from '../../utils/types'
import styles from './RatingStars.module.css'

interface Props {
  rating?: StarRating
  onRate?: (star: StarRating) => void
  size?: 'sm' | 'md'
}

export function RatingStars({ rating, onRate, size = 'md' }: Props) {
  const interactive = !!onRate
  return (
    <div
      className={`${styles.stars} ${styles[size]} ${interactive ? styles.interactive : ''}`}
      role={interactive ? 'group' : undefined}
      aria-label={interactive ? 'Rate this title' : rating ? `Rated ${rating} out of 5` : 'Not rated'}
    >
      {([1, 2, 3, 4, 5] as StarRating[]).map((star) => {
        const filled = rating !== undefined && star <= rating
        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              className={`${styles.star} ${filled ? styles.filled : ''}`}
              onClick={() => onRate(star)}
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
              aria-pressed={filled}
            >
              {filled ? '★' : '☆'}
            </button>
          )
        }
        return (
          <span key={star} className={`${styles.star} ${filled ? styles.filled : ''}`} aria-hidden="true">
            {filled ? '★' : '☆'}
          </span>
        )
      })}
    </div>
  )
}
