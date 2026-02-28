import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { EntryStrip } from './EntryStrip'
import type { Entry } from '../../utils/types'

const entries: Entry[] = [
  {
    title: 'Show Alpha',
    description: 'Alpha description',
    programType: 'series',
    releaseYear: 2020,
    images: { 'Poster Art': { url: 'https://example.com/alpha.jpg', width: 200, height: 300 } },
  },
  {
    title: 'Show Beta',
    description: 'Beta description',
    programType: 'movie',
    releaseYear: 2021,
    images: { 'Poster Art': { url: 'https://example.com/beta.jpg', width: 200, height: 300 } },
  },
]

describe('EntryStrip', () => {
  it('renders heading', () => {
    render(<EntryStrip heading="Continue Browsing" entries={entries} onSelect={vi.fn()} />)
    expect(screen.getByText('Continue Browsing')).toBeInTheDocument()
  })

  it('renders all entry titles', () => {
    render(<EntryStrip heading="Continue Browsing" entries={entries} onSelect={vi.fn()} />)
    expect(screen.getByText('Show Alpha')).toBeInTheDocument()
    expect(screen.getByText('Show Beta')).toBeInTheDocument()
  })

  it('renders a button for each entry', () => {
    render(<EntryStrip heading="Continue Browsing" entries={entries} onSelect={vi.fn()} />)
    expect(screen.getByRole('button', { name: /view show alpha/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /view show beta/i })).toBeInTheDocument()
  })

  it('calls onSelect with correct entry when clicked', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<EntryStrip heading="Continue Browsing" entries={entries} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /view show alpha/i }))
    expect(onSelect).toHaveBeenCalledWith(entries[0])
  })

  it('renders nothing when entries array is empty', () => {
    const { container } = render(
      <EntryStrip heading="Continue Browsing" entries={[]} onSelect={vi.fn()} />,
    )
    expect(container).toBeEmptyDOMElement()
  })
})
