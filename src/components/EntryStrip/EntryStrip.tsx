import type { Entry } from '../../utils/types'
import styles from './EntryStrip.module.css'

interface Props {
  heading: string
  entries: Entry[]
  onSelect: (entry: Entry) => void
}

export function EntryStrip({ heading, entries, onSelect }: Props) {
  if (entries.length === 0) return null

  return (
    <section className={styles.strip} aria-label={heading}>
      <h2 className={styles.heading}>{heading}</h2>
      <div className={styles.scroll}>
        {entries.map((entry) => (
          <button
            key={entry.title}
            className={styles.card}
            onClick={() => onSelect(entry)}
            aria-label={`View ${entry.title}`}
          >
            <img
              className={styles.poster}
              src={entry.images['Poster Art'].url}
              alt=""
              width={100}
              height={150}
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget
                target.onerror = null
                target.src = '/placeholder.png'
              }}
            />
            <span className={styles.title}>{entry.title}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
