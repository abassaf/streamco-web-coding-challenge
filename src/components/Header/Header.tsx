import { Link } from '@tanstack/react-router'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          DEMO Streaming
        </Link>
        <nav className={styles.pageNav} aria-label="Main navigation">
          <Link
            to="/series"
            className={styles.pageLink}
            activeProps={{ className: `${styles.pageLink} ${styles.pageLinkActive}` }}
          >
            Series
          </Link>
          <Link
            to="/movies"
            className={styles.pageLink}
            activeProps={{ className: `${styles.pageLink} ${styles.pageLinkActive}` }}
          >
            Movies
          </Link>
        </nav>
      </div>
      <nav className={styles.nav} aria-label="Account navigation">
        <a href="#" className={styles.loginLink}>
          Log in
        </a>
        <button className={styles.trialButton}>
          <span className={styles.trialFull}>Start your free trial</span>
          <span className={styles.trialShort}>Free trial</span>
        </button>
      </nav>
    </header>
  )
}
