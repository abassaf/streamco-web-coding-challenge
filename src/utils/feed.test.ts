import { describe, it, expect } from 'vitest'
import { getEntriesByType } from './feed'
import type { FeedEntry } from '../types'

function makeEntry(overrides: Partial<FeedEntry> = {}): FeedEntry {
  return {
    title: 'Test Title',
    description: 'desc',
    programType: 'series',
    releaseYear: 2015,
    images: { 'Poster Art': { url: 'http://example.com/img.jpg', width: 200, height: 300 } },
    ...overrides,
  }
}

describe('getEntriesByType', () => {
  it('filters by programType', () => {
    const entries = [
      makeEntry({ title: 'A Series', programType: 'series' }),
      makeEntry({ title: 'A Movie', programType: 'movie' }),
    ]
    const result = getEntriesByType(entries, 'series')
    expect(result).toHaveLength(1)
    expect(result[0]!.title).toBe('A Series')
  })

  it('filters out entries with releaseYear < 2010', () => {
    const entries = [
      makeEntry({ title: 'Old', releaseYear: 2005 }),
      makeEntry({ title: 'New', releaseYear: 2012 }),
    ]
    const result = getEntriesByType(entries, 'series')
    expect(result).toHaveLength(1)
    expect(result[0]!.title).toBe('New')
  })

  it('includes entries with releaseYear exactly 2010', () => {
    const entries = [makeEntry({ title: 'Edge', releaseYear: 2010 })]
    const result = getEntriesByType(entries, 'series')
    expect(result).toHaveLength(1)
  })

  it('sorts by title ascending', () => {
    const entries = [
      makeEntry({ title: 'Zorro' }),
      makeEntry({ title: 'Alpha' }),
      makeEntry({ title: 'Middle' }),
    ]
    const result = getEntriesByType(entries, 'series')
    expect(result.map((e) => e.title)).toEqual(['Alpha', 'Middle', 'Zorro'])
  })

  it('returns at most 21 entries', () => {
    const entries = Array.from({ length: 30 }, (_, i) =>
      makeEntry({ title: `Title ${String(i).padStart(2, '0')}` }),
    )
    const result = getEntriesByType(entries, 'series')
    expect(result).toHaveLength(21)
  })

  it('returns empty array when no entries match', () => {
    const entries = [makeEntry({ programType: 'movie' })]
    const result = getEntriesByType(entries, 'series')
    expect(result).toHaveLength(0)
  })

  it('filters by search term case-insensitively', () => {
    const entries = [
      makeEntry({ title: 'Breaking Bad' }),
      makeEntry({ title: 'Better Call Saul' }),
      makeEntry({ title: 'The Wire' }),
    ]
    const result = getEntriesByType(entries, 'series', 'breaking')
    expect(result).toHaveLength(1)
    expect(result[0]!.title).toBe('Breaking Bad')
  })

  it('applies search before slicing to 21', () => {
    const entries = Array.from({ length: 30 }, (_, i) =>
      makeEntry({ title: `Show ${String(i).padStart(2, '0')}` }),
    )
    const result = getEntriesByType(entries, 'series', 'Show 2')
    expect(result.length).toBeLessThanOrEqual(21)
    expect(result.every((e) => e.title.includes('Show 2'))).toBe(true)
  })

  it('returns empty when search matches nothing', () => {
    const entries = [makeEntry({ title: 'Wolf Creek' })]
    const result = getEntriesByType(entries, 'series', 'nonexistent')
    expect(result).toHaveLength(0)
  })
})
