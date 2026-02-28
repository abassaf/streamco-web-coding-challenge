import placeholderSrc from '../../assets/placeholder.png'
import styles from './Tile.module.css'

interface PosterTileProps {
  title: string
  imageUrl: string
}

export function PosterTile({ title, imageUrl }: PosterTileProps) {
  return (
    <div className={styles.tile}>
      <img
        className={styles.poster}
        src={imageUrl}
        alt={title}
        loading="lazy"
        onError={(e) => {
          ;(e.currentTarget as HTMLImageElement).src = placeholderSrc
        }}
      />
      <span className={styles.title}>{title}</span>
    </div>
  )
}

interface NavTileProps {
  label: string
  linkTitle: string
  imageSrc?: string
}

export function NavTile({ label, linkTitle, imageSrc }: NavTileProps) {
  return (
    <div className={styles.navTile}>
      <div className={styles.navTileImage}>
        {imageSrc && <img src={imageSrc} alt="" />}
        <span className={styles.navTileLabel}>{label}</span>
      </div>
      <span className={styles.navTileTitle}>{linkTitle}</span>
    </div>
  )
}
