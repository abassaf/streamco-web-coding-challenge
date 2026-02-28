import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import styles from './PageLayout.module.css'

interface Props {
  title: string
  count?: number
  children: ReactNode
}

export function PageLayout({ title, count, children }: Props) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.subHeader}>
        <div className={styles.subHeaderInner}>
          <div className={styles.titleRow}>
            {!isHome && (
              <Link to="/" className={styles.backLink} aria-label="Back to home">
                <span className={styles.backArrow}>←</span>
              </Link>
            )}
            <h1 className={styles.title}>{title}</h1>
            {count !== undefined && (
              <span className={styles.countBadge}>{count} titles</span>
            )}
          </div>
        </div>
      </div>
      {/* key forces remount on route change, triggering the fade-in animation */}
      <main key={pathname} className={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
