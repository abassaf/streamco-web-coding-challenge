import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { LoadingSpinner } from './LoadingSpinner'

describe('LoadingSpinner', () => {
  it('renders a skeleton grid of 21 cards', () => {
    const { container } = render(<LoadingSpinner />)
    const cards = container.querySelectorAll('[aria-hidden="true"]')
    expect(cards).toHaveLength(21)
  })

  it('has the correct ARIA role and label for status announcements', () => {
    render(<LoadingSpinner />)
    expect(screen.getByRole('status', { name: /loading content/i })).toBeInTheDocument()
  })
})
