import { describe, it, expect } from 'vitest'
import {
  filterAndSortEntries,
  searchEntries,
  filterByYearRange,
  sortEntries,
  isValidSort,
  isValidYearRange,
} from './feed'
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

// ── filterAndSortEntries (original, unchanged) ─────────────────────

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
    const entries = [makeEntry({ title: 'Zebra' }), makeEntry({ title: 'Apple' })]
    const original = [...entries]
    filterAndSortEntries(entries, 'series')
    expect(entries.map((e) => e.title)).toEqual(original.map((e) => e.title))
  })
})

// ── searchEntries ──────────────────────────────────────────────────

describe('searchEntries', () => {
  const entries = [
    makeEntry({ title: 'Wolf Creek' }),
    makeEntry({ title: 'Wonder Woman' }),
    makeEntry({ title: 'Rake' }),
  ]

  it('returns all entries when query is empty', () => {
    expect(searchEntries(entries, '')).toHaveLength(3)
  })

  it('returns all entries when query is whitespace only', () => {
    expect(searchEntries(entries, '   ')).toHaveLength(3)
  })

  it('filters case-insensitively by title', () => {
    const result = searchEntries(entries, 'wolf')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Wolf Creek')
  })

  it('matches partial substrings', () => {
    const result = searchEntries(entries, 'wo')
    expect(result.map((e) => e.title)).toEqual(['Wolf Creek', 'Wonder Woman'])
  })

  it('returns empty array when nothing matches', () => {
    expect(searchEntries(entries, 'zzz')).toHaveLength(0)
  })

  it('does not mutate the original array', () => {
    const copy = [...entries]
    searchEntries(entries, 'wolf')
    expect(entries).toEqual(copy)
  })
})

// ── filterByYearRange ──────────────────────────────────────────────

describe('filterByYearRange', () => {
  const entries = [
    makeEntry({ title: '2010 Show', releaseYear: 2010 }),
    makeEntry({ title: '2014 Show', releaseYear: 2014 }),
    makeEntry({ title: '2015 Show', releaseYear: 2015 }),
    makeEntry({ title: '2019 Show', releaseYear: 2019 }),
    makeEntry({ title: '2020 Show', releaseYear: 2020 }),
    makeEntry({ title: '2022 Show', releaseYear: 2022 }),
  ]

  it('"all" returns every entry', () => {
    expect(filterByYearRange(entries, 'all')).toHaveLength(6)
  })

  it('"2020s" returns only 2020 and later', () => {
    const result = filterByYearRange(entries, '2020s')
    expect(result.map((e) => e.releaseYear)).toEqual([2020, 2022])
  })

  it('"2015-2019" returns entries from 2015 to 2019 inclusive', () => {
    const result = filterByYearRange(entries, '2015-2019')
    expect(result.map((e) => e.releaseYear)).toEqual([2015, 2019])
  })

  it('"2010-2014" returns entries from 2010 to 2014 inclusive', () => {
    const result = filterByYearRange(entries, '2010-2014')
    expect(result.map((e) => e.releaseYear)).toEqual([2010, 2014])
  })

  it('does not mutate the original array', () => {
    const copy = [...entries]
    filterByYearRange(entries, '2020s')
    expect(entries).toEqual(copy)
  })
})

// ── sortEntries ────────────────────────────────────────────────────

describe('sortEntries', () => {
  const entries = [
    makeEntry({ title: 'Zebra', releaseYear: 2015 }),
    makeEntry({ title: 'Apple', releaseYear: 2020 }),
    makeEntry({ title: 'Mango', releaseYear: 2010 }),
  ]

  it('"az" sorts by title A→Z', () => {
    const result = sortEntries(entries, 'az')
    expect(result.map((e) => e.title)).toEqual(['Apple', 'Mango', 'Zebra'])
  })

  it('"za" sorts by title Z→A', () => {
    const result = sortEntries(entries, 'za')
    expect(result.map((e) => e.title)).toEqual(['Zebra', 'Mango', 'Apple'])
  })

  it('"newest" sorts by releaseYear descending', () => {
    const result = sortEntries(entries, 'newest')
    expect(result.map((e) => e.releaseYear)).toEqual([2020, 2015, 2010])
  })

  it('"oldest" sorts by releaseYear ascending', () => {
    const result = sortEntries(entries, 'oldest')
    expect(result.map((e) => e.releaseYear)).toEqual([2010, 2015, 2020])
  })

  it('does not mutate the original array', () => {
    const copy = [...entries]
    sortEntries(entries, 'za')
    expect(entries.map((e) => e.title)).toEqual(copy.map((e) => e.title))
  })
})

// ── validation helpers ─────────────────────────────────────────────

describe('isValidSort', () => {
  it('returns true for valid sort options', () => {
    expect(isValidSort('az')).toBe(true)
    expect(isValidSort('za')).toBe(true)
    expect(isValidSort('newest')).toBe(true)
    expect(isValidSort('oldest')).toBe(true)
  })

  it('returns false for invalid values', () => {
    expect(isValidSort('random')).toBe(false)
    expect(isValidSort(null)).toBe(false)
    expect(isValidSort(undefined)).toBe(false)
  })
})

describe('isValidYearRange', () => {
  it('returns true for valid year range options', () => {
    expect(isValidYearRange('all')).toBe(true)
    expect(isValidYearRange('2020s')).toBe(true)
    expect(isValidYearRange('2015-2019')).toBe(true)
    expect(isValidYearRange('2010-2014')).toBe(true)
  })

  it('returns false for invalid values', () => {
    expect(isValidYearRange('2000s')).toBe(false)
    expect(isValidYearRange(null)).toBe(false)
  })
})
