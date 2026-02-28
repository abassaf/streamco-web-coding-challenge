import { useState, useEffect, type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import { BackToTop } from '../BackToTop/BackToTop'
import { ToastContainer } from '../Toast/Toast'
import { SearchPalette } from '../SearchPalette/SearchPalette'
import { useAllEntries } from '../../utils/useFeed'
import styles from './PageLayout.module.css'

interface Props {
  title: string
  count?: number
  children: ReactNode
}

export function PageLayout({ title, count, children }: Props) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { entries: allEntries } = useAllEntries()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const inInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement

      if ((e.key === '/' && !inInput) || ((e.ctrlKey || e.metaKey) && e.key === 'k')) {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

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
              <span className={styles.countBadge}>{count} {count === 1 ? 'title' : 'titles'}</span>
            )}
          </div>
          <button
            className={styles.paletteHint}
            onClick={() => setPaletteOpen(true)}
            aria-label="Open search palette"
          >
            <span className={styles.paletteHintIcon}>🔍</span>
            <span className={styles.paletteHintText}>Search all…</span>
            <kbd className={styles.paletteHintKbd}>⌘K</kbd>
          </button>
        </div>
      </div>
      <main key={pathname} className={styles.main}>
        {children}
      </main>
      <Footer />
      <BackToTop />
      <ToastContainer />
      {paletteOpen && (
        <SearchPalette entries={allEntries} onClose={() => setPaletteOpen(false)} />
      )}
    </div>
  )
}
