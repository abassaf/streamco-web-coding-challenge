import { useParams } from '@tanstack/react-router'
import './PlaceholderPage.css'

function formatFeatureName(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function ComingSoonPage() {
  const { feature } = useParams({ from: '/coming-soon/$feature' })
  const name = formatFeatureName(feature)

  return (
    <main className="placeholder-page">
      <h1>{name}</h1>
      <p>Coming soon!</p>
    </main>
  )
}
