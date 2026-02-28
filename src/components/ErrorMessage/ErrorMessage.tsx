import styles from './ErrorMessage.module.css'

interface Props {
  message?: string
}

export function ErrorMessage({ message = 'Oops, something went wrong...' }: Props) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.card}>
        <span className={styles.icon}>⚠️</span>
        <h2 className={styles.heading}>Something went wrong</h2>
        <p className={styles.text}>{message}</p>
      </div>
    </div>
  )
}
