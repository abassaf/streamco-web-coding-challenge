import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from '@tanstack/react-router'
import type { Entry } from '../../utils/types'
import styles from './SearchPalette.module.css'

interface Props {
  entries: Entry[]
  onClose: () => void
}

export function SearchPalette({ entries, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const navigate = useNavigate()

  const results = query.trim()
    ? entries.filter((e) => e.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8)
    : []

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setHighlighted(0)
  }, [query])

  const selectEntry = useCallback(
    (entry: Entry) => {
      navigate({
        to: entry.programType === 'series' ? '/series' : '/movies',
        search: { q: entry.title, sort: 'az', year: 'all' },
      })
      onClose()
    },
    [navigate, onClose],
  )

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setHighlighted((h) => Math.min(h + 1, results.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setHighlighted((h) => Math.max(h - 1, 0))
      } else if (e.key === 'Enter' && results[highlighted]) {
        selectEntry(results[highlighted])
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [results, highlighted, onClose, selectEntry])

  // Scroll highlighted item into view
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const item = list.children[highlighted] as HTMLElement | undefined
    item?.scrollIntoView({ block: 'nearest' })
  }, [highlighted])

  return createPortal(
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div
        className={styles.palette}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search all titles"
      >
        <div className={styles.inputRow}>
          <span className={styles.inputIcon} aria-hidden="true">🔍</span>
          <input
            ref={inputRef}
            className={styles.input}
            type="search"
            placeholder="Search all titles…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search all titles"
            aria-controls="palette-results"
            aria-autocomplete="list"
          />
          <kbd className={styles.escHint}>Esc</kbd>
        </div>

        {results.length > 0 && (
          <ul
            id="palette-results"
            ref={listRef}
            className={styles.results}
            role="listbox"
            aria-label="Search results"
          >
            {results.map((entry, index) => (
              <li
                key={entry.title}
                role="option"
                aria-selected={index === highlighted}
                className={`${styles.result} ${index === highlighted ? styles.resultHighlighted : ''}`}
                onClick={() => selectEntry(entry)}
                onMouseEnter={() => setHighlighted(index)}
              >
                <span className={styles.resultBadge}>
                  {entry.programType === 'series' ? 'Series' : 'Movie'}
                </span>
                <span className={styles.resultYear}>{entry.releaseYear}</span>
                <span className={styles.resultTitle}>{entry.title}</span>
              </li>
            ))}
          </ul>
        )}

        {query.trim() !== '' && results.length === 0 && (
          <p className={styles.noResults}>No titles found for "{query}"</p>
        )}

        {query.trim() === '' && (
          <p className={styles.hint}>Start typing to search all series and movies</p>
        )}
      </div>
    </div>,
    document.body,
  )
}
