import type { FeedEntry } from '../types'
import './PosterGrid.css'

function PosterTile({ entry }: { entry: FeedEntry }) {
  const imageUrl = entry.images['Poster Art']?.url

  return (
    <div className="poster-tile">
      <div className="poster-wrapper">
        {imageUrl ? (
          <img src={imageUrl} alt={entry.title} />
        ) : (
          <div className="poster-placeholder" />
        )}
      </div>
      <p className="poster-title">{entry.title}</p>
    </div>
  )
}

interface PosterGridProps {
  entries: FeedEntry[]
}

export function PosterGrid({ entries }: PosterGridProps) {
  return (
    <div className="poster-grid">
      {entries.map((entry) => (
        <PosterTile key={entry.title} entry={entry} />
      ))}
    </div>
  )
}
