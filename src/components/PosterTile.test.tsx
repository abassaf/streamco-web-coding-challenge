import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PosterTile } from './PosterTile'
import type { FeedEntry } from '../types'

const mockEntry: FeedEntry = {
  title: 'Breaking Bad',
  description: 'A chemistry teacher turns to cooking meth.',
  programType: 'series',
  releaseYear: 2011,
  images: { 'Poster Art': { url: 'https://example.com/bb.jpg', width: 200, height: 300 } },
}

describe('PosterTile', () => {
  it('renders the title', () => {
    render(<PosterTile entry={mockEntry} onSelect={() => {}} />)
    expect(screen.getByText('Breaking Bad')).toBeInTheDocument()
  })

  it('renders the poster image with correct src', () => {
    render(<PosterTile entry={mockEntry} onSelect={() => {}} />)
    const img = screen.getByAltText('Breaking Bad poster')
    expect(img).toHaveAttribute('src', 'https://example.com/bb.jpg')
  })

  it('renders with correct alt text', () => {
    render(<PosterTile entry={mockEntry} onSelect={() => {}} />)
    expect(screen.getByAltText('Breaking Bad poster')).toBeInTheDocument()
  })

  it('falls back to placeholder on image error', () => {
    render(<PosterTile entry={mockEntry} onSelect={() => {}} />)
    const img = screen.getByAltText('Breaking Bad poster')
    fireEvent.error(img)
    expect(img).toHaveAttribute('src', '/assets/placeholder.png')
  })

  it('calls onSelect when tile is clicked', () => {
    const onSelect = vi.fn()
    render(<PosterTile entry={mockEntry} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('listitem'))
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
