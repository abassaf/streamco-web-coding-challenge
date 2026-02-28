import { Link } from '@tanstack/react-router'
import { PageLayout } from '../components/PageLayout/PageLayout'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <PageLayout title="Page Not Found">
      <div className={styles.container}>
        <div className={styles.card}>
          <span className={styles.code}>404</span>
          <h2 className={styles.heading}>Page not found</h2>
          <p className={styles.text}>
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link to="/" className={styles.homeLink}>
            Back to home
          </Link>
        </div>
      </div>
    </PageLayout>
  )
}
