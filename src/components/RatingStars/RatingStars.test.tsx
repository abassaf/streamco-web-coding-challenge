import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { RatingStars } from './RatingStars'

describe('RatingStars', () => {
  it('renders 5 stars', () => {
    render(<RatingStars />)
    // 5 filled/empty star spans
    expect(screen.getAllByText(/[★☆]/)).toHaveLength(5)
  })

  it('shows correct number of filled stars for rating', () => {
    render(<RatingStars rating={3} />)
    expect(screen.getAllByText('★')).toHaveLength(3)
    expect(screen.getAllByText('☆')).toHaveLength(2)
  })

  it('shows all filled stars for rating 5', () => {
    render(<RatingStars rating={5} />)
    expect(screen.getAllByText('★')).toHaveLength(5)
    expect(screen.queryAllByText('☆')).toHaveLength(0)
  })

  it('shows all empty stars when no rating', () => {
    render(<RatingStars />)
    expect(screen.queryAllByText('★')).toHaveLength(0)
    expect(screen.getAllByText('☆')).toHaveLength(5)
  })

  it('renders interactive buttons when onRate is provided', () => {
    render(<RatingStars onRate={vi.fn()} />)
    expect(screen.getAllByRole('button')).toHaveLength(5)
  })

  it('does not render buttons when onRate is not provided', () => {
    render(<RatingStars />)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })

  it('calls onRate with correct star value when clicked', async () => {
    const user = userEvent.setup()
    const onRate = vi.fn()
    render(<RatingStars onRate={onRate} />)
    await user.click(screen.getByRole('button', { name: /rate 4 stars/i }))
    expect(onRate).toHaveBeenCalledWith(4)
  })

  it('calls onRate with 1 for the first star', async () => {
    const user = userEvent.setup()
    const onRate = vi.fn()
    render(<RatingStars onRate={onRate} />)
    await user.click(screen.getByRole('button', { name: /rate 1 star$/i }))
    expect(onRate).toHaveBeenCalledWith(1)
  })
})
