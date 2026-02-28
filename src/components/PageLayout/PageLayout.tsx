import type { ReactNode } from 'react'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import styles from './PageLayout.module.css'

interface Props {
  title: string
  children: ReactNode
}

export function PageLayout({ title, children }: Props) {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.subHeader}>
        <h1>{title}</h1>
      </div>
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  )
}
