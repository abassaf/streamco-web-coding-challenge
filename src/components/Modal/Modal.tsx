import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from '@tanstack/react-router'
import type { Entry, StarRating } from '../../utils/types'
import { RatingStars } from '../RatingStars/RatingStars'
import styles from './Modal.module.css'

interface Props {
  entry: Entry
  isFavourite: boolean
  onToggleFavourite: () => void
  onClose: () => void
  relatedEntries?: Entry[]
  onSelectRelated?: (entry: Entry) => void
  rating?: StarRating
  onRate?: (star: StarRating) => void
}

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

export function Modal({ entry, isFavourite, onToggleFavourite, onClose, relatedEntries, onSelectRelated, rating, onRate }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // Focus the close button on open; restore focus on close
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()
    return () => {
      prev?.focus()
    }
  }, [])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  // Focus trap
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handler = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const nodes = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
      const first = nodes[0]
      const last  = nodes[nodes.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const hasRelated = relatedEntries && relatedEntries.length > 0

  return createPortal(
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={styles.dialog}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeBtnRef} className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className={styles.layout}>
          <img
            className={styles.poster}
            src={entry.images['Poster Art'].url}
            alt={entry.title}
            width={200}
            height={300}
          />
          <div className={styles.info}>
            <div className={styles.badges}>
              <span className={styles.badge}>
                {entry.programType === 'series' ? 'Series' : 'Movie'}
              </span>
              <span className={styles.badgeYear}>{entry.releaseYear}</span>
            </div>

            <RatingStars rating={rating} onRate={onRate} size="md" />

            <h2 id="modal-title" className={styles.title}>
              {entry.title}
            </h2>

            <p className={styles.description}>{entry.description}</p>

            <div className={styles.actions}>
              <button
                className={`${styles.favBtn} ${isFavourite ? styles.favBtnActive : ''}`}
                onClick={onToggleFavourite}
              >
                {isFavourite ? '♥ Saved to My List' : '♡ Add to My List'}
              </button>
              <Link
                to="/entry/$slug"
                params={{ slug: encodeURIComponent(entry.title) }}
                className={styles.detailLink}
                onClick={onClose}
              >
                View full details →
              </Link>
            </div>
          </div>
        </div>

        {hasRelated && (
          <div className={styles.related}>
            <h3 className={styles.relatedHeading}>More like this</h3>
            <div className={styles.relatedScroll}>
              {relatedEntries.map((rel) => (
                <button
                  key={rel.title}
                  className={styles.relatedCard}
                  onClick={() => onSelectRelated?.(rel)}
                  aria-label={`View ${rel.title}`}
                >
                  <img
                    className={styles.relatedPoster}
                    src={rel.images['Poster Art'].url}
                    alt=""
                    width={80}
                    height={120}
                    loading="lazy"
                  />
                  <span className={styles.relatedTitle}>{rel.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
