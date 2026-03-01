import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Modal } from './Modal'
import type { FeedEntry } from '../types'

const mockEntry: FeedEntry = {
  title: 'Wolf Creek',
  description: 'A terrifying adventure in the outback.',
  programType: 'series',
  releaseYear: 2016,
  images: { 'Poster Art': { url: 'https://example.com/wolf.jpg', width: 200, height: 300 } },
}

describe('Modal', () => {
  it('renders entry details', () => {
    render(<Modal entry={mockEntry} onClose={() => {}} />)
    expect(screen.getByText('Wolf Creek')).toBeInTheDocument()
    expect(screen.getByText('2016')).toBeInTheDocument()
    expect(screen.getByText('A terrifying adventure in the outback.')).toBeInTheDocument()
  })

  it('renders with dialog role and aria-modal', () => {
    render(<Modal entry={mockEntry} onClose={() => {}} />)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
  })

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<Modal entry={mockEntry} onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close modal'))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('calls onClose when Escape is pressed', () => {
    const onClose = vi.fn()
    render(<Modal entry={mockEntry} onClose={onClose} />)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('calls onClose when backdrop is clicked', () => {
    const onClose = vi.fn()
    render(<Modal entry={mockEntry} onClose={onClose} />)
    const backdrop = screen.getByRole('dialog')
    fireEvent.click(backdrop)
    expect(onClose).toHaveBeenCalledOnce()
  })
})
