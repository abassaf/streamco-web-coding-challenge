import { Component } from 'react'
import type { ReactNode, ErrorInfo } from 'react'
import './ErrorBoundary.css'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary">
          <h2>Something went wrong</h2>
          <p>An unexpected error occurred while rendering this page.</p>
          <button
            className="error-boundary-btn"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
