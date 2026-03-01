import { Link } from '@tanstack/react-router'
import './Header.css'

export function Header() {
  return (
    <header className="header">
      <nav className="header-inner">
        <div className="header-left">
          <Link to="/" className="header-logo">DEMO Streaming</Link>
          <nav className="header-nav" aria-label="Main navigation">
            <Link
              to="/series"
              className="header-nav-link"
              activeProps={{ className: 'header-nav-link header-nav-link--active' }}
            >
              Series
            </Link>
            <Link
              to="/movies"
              className="header-nav-link"
              activeProps={{ className: 'header-nav-link header-nav-link--active' }}
            >
              Movies
            </Link>
          </nav>
        </div>
        <div className="header-actions">
          <Link to="/coming-soon/$feature" params={{ feature: 'login' }} className="header-login">
            Log in
          </Link>
          <Link to="/coming-soon/$feature" params={{ feature: 'free-trial' }} className="header-trial">
            Start your free trial
          </Link>
        </div>
      </nav>
    </header>
  )
}
