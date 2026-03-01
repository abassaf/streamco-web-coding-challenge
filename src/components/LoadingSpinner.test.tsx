import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LoadingSpinner } from './LoadingSpinner'

describe('LoadingSpinner', () => {
  it('renders with accessible loading status', () => {
    render(<LoadingSpinner />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('renders 21 skeleton cards', () => {
    const { container } = render(<LoadingSpinner />)
    const cards = container.querySelectorAll('.skeleton-card')
    expect(cards).toHaveLength(21)
  })

  it('includes a screen-reader-only loading text', () => {
    render(<LoadingSpinner />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })
})
