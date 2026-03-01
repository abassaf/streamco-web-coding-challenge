import { Link } from '@tanstack/react-router'
import { useTitle } from '../hooks/useTitle'
import './HomePage.css'

export function HomePage() {
  useTitle('DEMO Streaming')
  return (
    <main>
      <section className="sub-header">
        <h1>Popular Titles</h1>
      </section>
      <div className="home home-tiles">
        <Link to="/series" className="home-tile">
          <div className="home-tile-image">
            <span>SERIES</span>
          </div>
          <p className="home-tile-label">Popular Series</p>
        </Link>
        <Link to="/movies" className="home-tile">
          <div className="home-tile-image">
            <span>MOVIES</span>
          </div>
          <p className="home-tile-label">Popular Movies</p>
        </Link>
      </div>
    </main>
  )
}
