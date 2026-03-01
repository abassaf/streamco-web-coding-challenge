import { createPortal } from 'react-dom'
import type { FeedEntry } from '../types'
import './Modal.css'

interface ModalProps {
  entry: FeedEntry
  onClose: () => void
}

export function Modal({ entry, onClose }: ModalProps) {
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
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
