import styles from './LoadingSpinner.module.css'

export function LoadingSpinner() {
  return (
    <div className={styles.container} role="status" aria-live="polite">
      <p className={styles.text}>Loading...</p>
    </div>
  )
}
