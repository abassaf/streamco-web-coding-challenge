import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { PosterGrid } from './PosterGrid'
import type { Entry } from '../../utils/types'

function makeEntry(title: string, programType: Entry['programType'] = 'series'): Entry {
  return {
    title,
    description: 'desc',
    programType,
    images: { 'Poster Art': { url: `https://example.com/${title}.jpg`, width: 1000, height: 1500 } },
    releaseYear: 2020,
  }
}

describe('PosterGrid', () => {
  it('renders the correct number of tiles', () => {
    const entries = [makeEntry('Show A'), makeEntry('Show B'), makeEntry('Show C')]
    render(<PosterGrid entries={entries} />)
    // Each tile renders an img with alt=title
    expect(screen.getAllByRole('img')).toHaveLength(3)
  })

  it('renders each entry title as image alt text', () => {
    const entries = [makeEntry('Alpha'), makeEntry('Beta')]
    render(<PosterGrid entries={entries} />)
    expect(screen.getByAltText('Alpha')).toBeInTheDocument()
    expect(screen.getByAltText('Beta')).toBeInTheDocument()
  })

  it('renders an empty grid when no entries are provided', () => {
    const { container } = render(<PosterGrid entries={[]} />)
    expect(container.querySelectorAll('img')).toHaveLength(0)
  })
})
