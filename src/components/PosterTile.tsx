import { useState } from 'react'
import type { FeedEntry } from '../types'
import './PosterTile.css'

interface PosterTileProps {
  entry: FeedEntry
  onSelect: () => void
}

const PLACEHOLDER = '/assets/placeholder.png'

export function PosterTile({ entry, onSelect }: PosterTileProps) {
  const [imgSrc, setImgSrc] = useState(entry.images['Poster Art'].url)
  const [loaded, setLoaded] = useState(false)

  return (
    <a
      href="#"
      className="poster-tile"
      role="listitem"
      onClick={(e) => {
        e.preventDefault()
        onSelect()
      }}
      aria-label={entry.title}
    >
      <img
        className={`poster-tile-img${loaded ? ' loaded' : ''}`}
        src={imgSrc}
        alt={`${entry.title} poster`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setImgSrc(PLACEHOLDER)
          setLoaded(true)
        }}
        loading="lazy"
        decoding="async"
      />
      <p className="poster-tile-title">{entry.title}</p>
    </a>
  )
}
