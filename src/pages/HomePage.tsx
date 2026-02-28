import { Link } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import { NavTile } from '../components/Tile/Tile'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <PageLayout title="Popular Titles">
      <section className={styles.hero} aria-label="Browse content">
        <p className={styles.eyebrow}>Browse</p>
        <h2 className={styles.heading}>What do you want to watch?</h2>
        <div className={styles.tiles}>
          <Link to="/series" style={{ textDecoration: 'none' }}>
            <NavTile label="SERIES" linkTitle="Popular Series" />
          </Link>
          <Link to="/movies" style={{ textDecoration: 'none' }}>
            <NavTile label="MOVIES" linkTitle="Popular Movies" />
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
