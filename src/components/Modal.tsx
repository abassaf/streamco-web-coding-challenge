import { useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import type { FeedEntry } from '../types'
import './Modal.css'

interface ModalProps {
  entry: FeedEntry
  onClose: () => void
}

export function Modal({ entry, onClose }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }

      if (e.key === 'Tab') {
        const modal = modalRef.current
        if (!modal) return

        const focusable = modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (!first || !last) return

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose],
  )

  useEffect(() => {
    closeRef.current?.focus()
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  return createPortal(
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
    >
      <div className="modal-card" ref={modalRef}>
        <button
          ref={closeRef}
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <div className="modal-body">
          <img
            className="modal-poster"
            src={entry.images['Poster Art'].url}
            alt={`${entry.title} poster`}
          />
          <div className="modal-info">
            <h2 className="modal-title">{entry.title}</h2>
            <p className="modal-year">{entry.releaseYear}</p>
            <p className="modal-desc">{entry.description}</p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
