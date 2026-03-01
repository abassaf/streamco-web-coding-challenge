import { useState } from 'react'
import type { FeedEntry } from '../types'
import { PosterTile } from './PosterTile'
import { Modal } from './Modal'
import './PosterGrid.css'

interface PosterGridProps {
  entries: FeedEntry[]
}

export function PosterGrid({ entries }: PosterGridProps) {
  const [selected, setSelected] = useState<FeedEntry | null>(null)

  return (
    <>
      <div className="poster-grid" role="list">
        {entries.map((entry) => (
          <PosterTile
            key={entry.title}
            entry={entry}
            onSelect={() => setSelected(entry)}
          />
        ))}
      </div>
      {selected && (
        <Modal entry={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
