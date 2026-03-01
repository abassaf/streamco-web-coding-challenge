import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders error text', () => {
    render(<ErrorMessage />)
    expect(screen.getByText('Oops, something went wrong...')).toBeInTheDocument()
  })

  it('does not render retry button when no onRetry prop', () => {
    render(<ErrorMessage />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onRetry when button is clicked', () => {
    const onRetry = vi.fn()
    render(<ErrorMessage onRetry={onRetry} />)
    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
    expect(onRetry).toHaveBeenCalledOnce()
  })
})
