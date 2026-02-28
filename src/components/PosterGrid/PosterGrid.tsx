import type { Entry } from '../../utils/types'
import { PosterTile } from '../Tile/Tile'
import styles from './PosterGrid.module.css'

interface Props {
  entries: Entry[]
}

export function PosterGrid({ entries }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {entries.map((entry, index) => (
          <PosterTile
            key={entry.title}
            title={entry.title}
            imageUrl={entry.images['Poster Art'].url}
            index={index}
          />
        ))}
      </div>
    </div>
  )
}
