import { describe, it, expect } from 'vitest'
import { filterAndSortEntries } from './feed'
import type { Entry } from './types'

function makeEntry(overrides: Partial<Entry> = {}): Entry {
  return {
    title: 'Test Title',
    description: 'desc',
    programType: 'series',
    images: { 'Poster Art': { url: 'http://example.com/img.jpg', width: 1000, height: 1500 } },
    releaseYear: 2015,
    ...overrides,
  }
}

describe('filterAndSortEntries', () => {
  it('filters by programType — keeps only series', () => {
    const entries = [
      makeEntry({ title: 'A Series', programType: 'series' }),
      makeEntry({ title: 'A Movie', programType: 'movie' }),
    ]
    const result = filterAndSortEntries(entries, 'series')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('A Series')
  })

  it('filters by programType — keeps only movies', () => {
    const entries = [
      makeEntry({ title: 'A Series', programType: 'series' }),
      makeEntry({ title: 'A Movie', programType: 'movie' }),
    ]
    const result = filterAndSortEntries(entries, 'movie')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('A Movie')
  })

  it('filters out entries with releaseYear < 2010', () => {
    const entries = [
      makeEntry({ title: 'Old Show', releaseYear: 2009 }),
      makeEntry({ title: 'Boundary Show', releaseYear: 2010 }),
      makeEntry({ title: 'New Show', releaseYear: 2022 }),
    ]
    const result = filterAndSortEntries(entries, 'series')
    expect(result.map((e) => e.title)).toEqual(['Boundary Show', 'New Show'])
  })

  it('keeps entries with releaseYear exactly 2010', () => {
    const entries = [makeEntry({ title: 'Edge Case', releaseYear: 2010 })]
    const result = filterAndSortEntries(entries, 'series')
    expect(result).toHaveLength(1)
  })

  it('sorts entries by title in ascending alphanumeric order', () => {
    const entries = [
      makeEntry({ title: 'Zebra' }),
      makeEntry({ title: '2 Broke Girls' }),
      makeEntry({ title: 'Apple' }),
    ]
    const result = filterAndSortEntries(entries, 'series')
    expect(result.map((e) => e.title)).toEqual(['2 Broke Girls', 'Apple', 'Zebra'])
  })

  it('slices to a maximum of 21 entries', () => {
    const entries = Array.from({ length: 30 }, (_, i) =>
      makeEntry({ title: `Show ${String(i).padStart(2, '0')}` }),
    )
    const result = filterAndSortEntries(entries, 'series')
    expect(result).toHaveLength(21)
  })

  it('returns fewer than 21 entries when not enough data exists', () => {
    const entries = [makeEntry({ title: 'Only One' })]
    const result = filterAndSortEntries(entries, 'series')
    expect(result).toHaveLength(1)
  })

  it('returns empty array when no entries match the filter', () => {
    const entries = [makeEntry({ title: 'A Movie', programType: 'movie' })]
    const result = filterAndSortEntries(entries, 'series')
    expect(result).toHaveLength(0)
  })

  it('does not mutate the original entries array', () => {
    const entries = [
      makeEntry({ title: 'Zebra' }),
      makeEntry({ title: 'Apple' }),
    ]
    const original = [...entries]
    filterAndSortEntries(entries, 'series')
    expect(entries.map((e) => e.title)).toEqual(original.map((e) => e.title))
  })
})
