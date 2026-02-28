import { Link } from '@tanstack/react-router'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        DEMO Streaming
      </Link>
      <nav className={styles.nav}>
        <a href="#" className={styles.loginLink}>
          Log in
        </a>
        <button className={styles.trialButton}>Start your free trial</button>
      </nav>
    </header>
  )
}
