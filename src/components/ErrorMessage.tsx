import './ErrorMessage.css'

interface ErrorMessageProps {
  onRetry?: () => void
}

export function ErrorMessage({ onRetry }: ErrorMessageProps) {
  return (
    <div className="error-container">
      <p className="error-text">Oops, something went wrong...</p>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  )
}
