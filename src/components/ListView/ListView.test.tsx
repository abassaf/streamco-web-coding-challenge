import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { ListView } from './ListView'
import type { Entry } from '../../utils/types'

const mockEntries: Entry[] = [
  {
    title: 'Alpha Show',
    description: 'A great series.',
    programType: 'series',
    images: { 'Poster Art': { url: 'https://example.com/alpha.jpg', width: 1000, height: 1500 } },
    releaseYear: 2020,
  },
  {
    title: 'Beta Movie',
    description: 'An amazing film.',
    programType: 'movie',
    images: { 'Poster Art': { url: 'https://example.com/beta.jpg', width: 1000, height: 1500 } },
    releaseYear: 2018,
  },
]

describe('ListView', () => {
  it('renders the correct number of rows', () => {
    render(<ListView entries={mockEntries} />)
    expect(screen.getAllByRole('button', { name: /view details/i })).toHaveLength(2)
  })

  it('renders entry titles', () => {
    render(<ListView entries={mockEntries} />)
    expect(screen.getByText('Alpha Show')).toBeInTheDocument()
    expect(screen.getByText('Beta Movie')).toBeInTheDocument()
  })

  it('renders year and type badges', () => {
    render(<ListView entries={mockEntries} />)
    expect(screen.getByText('2020')).toBeInTheDocument()
    expect(screen.getByText('2018')).toBeInTheDocument()
    expect(screen.getByText('Series')).toBeInTheDocument()
    expect(screen.getByText('Movie')).toBeInTheDocument()
  })

  it('shows empty state when entries is empty', () => {
    render(<ListView entries={[]} />)
    expect(screen.getByText(/no titles found/i)).toBeInTheDocument()
  })

  it('calls onSelect when row is clicked', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ListView entries={mockEntries} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /view details for alpha show/i }))
    expect(onSelect).toHaveBeenCalledWith(mockEntries[0])
  })

  it('renders heart buttons when onToggleFavourite is provided', () => {
    const onToggle = vi.fn()
    render(<ListView entries={mockEntries} onToggleFavourite={onToggle} />)
    const heartBtns = screen.getAllByRole('button', { name: /add .* to my list/i })
    expect(heartBtns).toHaveLength(2)
  })

  it('shows active heart for favourited entries', () => {
    const favourites = new Set(['Alpha Show'])
    render(<ListView entries={mockEntries} favourites={favourites} onToggleFavourite={vi.fn()} />)
    expect(screen.getByRole('button', { name: /remove alpha show/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add beta movie/i })).toBeInTheDocument()
  })

  it('shows Load more button when hasMore is true', () => {
    render(<ListView entries={mockEntries} hasMore remaining={5} onLoadMore={vi.fn()} />)
    expect(screen.getByRole('button', { name: /load more/i })).toBeInTheDocument()
    expect(screen.getByText(/5 more titles/i)).toBeInTheDocument()
  })
})
