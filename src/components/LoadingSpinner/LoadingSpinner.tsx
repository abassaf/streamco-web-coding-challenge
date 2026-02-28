import styles from './LoadingSpinner.module.css'

const SKELETON_COUNT = 21

export function LoadingSpinner() {
  return (
    <div className={styles.wrapper} role="status" aria-label="Loading content">
      <div className={styles.grid}>
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <div key={i} className={styles.card} aria-hidden="true">
            <div className={styles.posterSkeleton} />
            <div className={styles.titleSkeleton} />
          </div>
        ))}
      </div>
    </div>
  )
}
