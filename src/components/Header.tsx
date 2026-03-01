import { Link } from '@tanstack/react-router'
import './Header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          DEMO Streaming
        </Link>
        <div className="header-actions">
          <span className="header-login">Log in</span>
          <button className="header-trial">START YOUR FREE TRIAL</button>
        </div>
      </div>
    </header>
  )
}
