import facebookIcon from '../../assets/social/facebook-white.svg'
import twitterIcon from '../../assets/social/twitter-white.svg'
import instagramIcon from '../../assets/social/instagram-white.svg'
import appStoreIcon from '../../assets/store/app-store.svg'
import playStoreIcon from '../../assets/store/play-store.svg'
import windowsStoreIcon from '../../assets/store/windows-store.svg'
import styles from './Footer.module.css'

const footerLinks = [
  'Home',
  'Terms and Conditions',
  'Privacy Policy',
  'Collection Statement',
  'Help',
  'Manage Account',
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.footerTop}>
          <div className={styles.social}>
            <a href="#" className={styles.socialLink} aria-label="Facebook">
              <img src={facebookIcon} alt="Facebook" />
            </a>
            <a href="#" className={styles.socialLink} aria-label="Twitter">
              <img src={twitterIcon} alt="Twitter" />
            </a>
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              <img src={instagramIcon} alt="Instagram" />
            </a>
          </div>
          <div className={styles.stores}>
            <a href="#" className={styles.storeLink} aria-label="Download on the App Store">
              <img src={appStoreIcon} alt="App Store" />
            </a>
            <a href="#" className={styles.storeLink} aria-label="Get it on Google Play">
              <img src={playStoreIcon} alt="Google Play" />
            </a>
            <a href="#" className={styles.storeLink} aria-label="Get it from Microsoft">
              <img src={windowsStoreIcon} alt="Windows Store" />
            </a>
          </div>
        </div>
        <hr className={styles.divider} />
        <nav className={styles.links} aria-label="Footer navigation">
          {footerLinks.map((link, i) => (
            <span key={link}>
              <a href="#">{link}</a>
              {i < footerLinks.length - 1 && <span className={styles.separator}>|</span>}
            </span>
          ))}
        </nav>
        <p className={styles.copyright}>
          Copyright &copy; 2016 DEMO Streaming. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
