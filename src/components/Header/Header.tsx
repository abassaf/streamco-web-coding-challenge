import { Link } from '@tanstack/react-router'
import { useFavouritesContext } from '../../utils/FavouritesContext'
import { useTheme } from '../../utils/useTheme'
import styles from './Header.module.css'

export function Header() {
  const { favourites } = useFavouritesContext()
  const [theme, toggleTheme] = useTheme()
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          DEMO Streaming
        </Link>
        <nav className={styles.pageNav} aria-label="Main navigation">
          <Link
            to="/series"
            search={{ q: '', sort: 'az', year: 'all' }}
            className={styles.pageLink}
            activeProps={{ className: `${styles.pageLink} ${styles.pageLinkActive}` }}
          >
            Series
          </Link>
          <Link
            to="/movies"
            search={{ q: '', sort: 'az', year: 'all' }}
            className={styles.pageLink}
            activeProps={{ className: `${styles.pageLink} ${styles.pageLinkActive}` }}
          >
            Movies
          </Link>
          <Link
            to="/my-list"
            search={{ sort: 'az', q: '', year: 'all' }}
            className={styles.pageLink}
            activeProps={{ className: `${styles.pageLink} ${styles.pageLinkActive}` }}
          >
            My List
            {favourites.size > 0 && (
              <span className={styles.badge}>{favourites.size}</span>
            )}
          </Link>
        </nav>
      </div>
      <nav className={styles.nav} aria-label="Account navigation">
        <button
          className={styles.themeBtn}
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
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
