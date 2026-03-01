import { Link } from '@tanstack/react-router'
import './Footer.css'

const footerLinks = [
  { label: 'Terms and Conditions', feature: 'terms-and-conditions' },
  { label: 'Privacy Policy', feature: 'privacy-policy' },
  { label: 'Collection Statement', feature: 'collection-statement' },
  { label: 'Help', feature: 'help' },
  { label: 'Manage Account', feature: 'manage-account' },
] as const

function XLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          {footerLinks.map(({ label, feature }) => (
            <span key={feature}>
              <span className="footer-sep">|</span>
              <Link to="/coming-soon/$feature" params={{ feature }}>
                {label}
              </Link>
            </span>
          ))}
        </nav>
        <p className="footer-copyright">
          Copyright &copy; 2016 DEMO Streaming. All Rights Reserved.
        </p>
        <div className="footer-bottom">
          <div className="footer-social">
            <a href="https://www.facebook.com/StanAustralia/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img src="/assets/social/facebook-white.svg" alt="" width="24" height="24" />
            </a>
            <a href="https://x.com/StanAustralia" target="_blank" rel="noopener noreferrer" aria-label="X (formerly Twitter)" className="footer-x-link">
              <XLogo />
            </a>
            <a href="https://www.instagram.com/stanaustralia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img src="/assets/social/instagram-white.svg" alt="" width="24" height="24" />
            </a>
          </div>
          <div className="footer-stores">
            <a href="https://apps.apple.com/au/app/stan/id948095331" target="_blank" rel="noopener noreferrer">
              <img src="/assets/store/app-store.svg" alt="Download on the App Store" height="36" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=au.com.stan.and" target="_blank" rel="noopener noreferrer">
              <img src="/assets/store/play-store.svg" alt="Get it on Google Play" height="36" />
            </a>
            <a href="https://apps.microsoft.com/detail/9nblggh4wz0p" target="_blank" rel="noopener noreferrer">
              <img src="/assets/store/windows-store.svg" alt="Get it from Microsoft" height="36" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
