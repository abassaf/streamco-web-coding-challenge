import './LoadingSpinner.css'

const SKELETON_COUNT = 21

export function LoadingSpinner() {
  return (
    <div className="skeleton-grid" role="status" aria-label="Loading content">
      {Array.from({ length: SKELETON_COUNT }, (_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-poster" />
          <div className="skeleton-title" />
        </div>
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  )
}
