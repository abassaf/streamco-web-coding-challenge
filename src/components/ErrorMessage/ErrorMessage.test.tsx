import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders the default error message', () => {
    render(<ErrorMessage />)
    expect(screen.getByText('Oops, something went wrong...')).toBeInTheDocument()
  })

  it('renders a custom error message when provided', () => {
    render(<ErrorMessage message="Custom error" />)
    expect(screen.getByText('Custom error')).toBeInTheDocument()
  })

  it('has role="alert" for accessibility', () => {
    render(<ErrorMessage />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
