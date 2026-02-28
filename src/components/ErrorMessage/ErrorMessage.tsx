import styles from './ErrorMessage.module.css'

interface Props {
  message?: string
}

export function ErrorMessage({ message = 'Oops, something went wrong...' }: Props) {
  return (
    <div className={styles.container} role="alert">
      <p className={styles.text}>{message}</p>
    </div>
  )
}
