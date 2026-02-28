import type { Entry, ProgramType, Ratings, SortOption, YearRange } from './types'

const MIN_RELEASE_YEAR = 2010
const MAX_ENTRIES = 21

// Original function kept for tests / backwards compatibility
export function filterAndSortEntries(entries: Entry[], programType: ProgramType): Entry[] {
  return entries
    .filter((e) => e.programType === programType && e.releaseYear >= MIN_RELEASE_YEAR)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, MAX_ENTRIES)
}

// ── Modular utilities used by the UI layer ─────────────────────────

export function getEntriesByType(entries: Entry[], programType: ProgramType): Entry[] {
  return entries.filter(
    (e) => e.programType === programType && e.releaseYear >= MIN_RELEASE_YEAR,
  )
}

export function searchEntries(entries: Entry[], query: string): Entry[] {
  const q = query.trim().toLowerCase()
  if (!q) return entries
  return entries.filter((e) => e.title.toLowerCase().includes(q))
}

export function filterByYearRange(entries: Entry[], range: YearRange): Entry[] {
  switch (range) {
    case 'all':       return entries
    case '2020s':     return entries.filter((e) => e.releaseYear >= 2020)
    case '2015-2019': return entries.filter((e) => e.releaseYear >= 2015 && e.releaseYear <= 2019)
    case '2010-2014': return entries.filter((e) => e.releaseYear >= 2010 && e.releaseYear <= 2014)
  }
}

export function sortEntries(entries: Entry[], sort: SortOption, ratings: Ratings = {}): Entry[] {
  const copy = [...entries]
  switch (sort) {
    case 'az':        return copy.sort((a, b) => a.title.localeCompare(b.title))
    case 'za':        return copy.sort((a, b) => b.title.localeCompare(a.title))
    case 'newest':    return copy.sort((a, b) => b.releaseYear - a.releaseYear)
    case 'oldest':    return copy.sort((a, b) => a.releaseYear - b.releaseYear)
    case 'top-rated': return copy.sort((a, b) => {
      const ra = ratings[a.title] ?? 0
      const rb = ratings[b.title] ?? 0
      return rb - ra
    })
  }
}

// ── Validation helpers used by the router ──────────────────────────

const VALID_SORTS: SortOption[] = ['az', 'za', 'newest', 'oldest', 'top-rated']
const VALID_YEARS: YearRange[]  = ['all', '2020s', '2015-2019', '2010-2014']

export function isValidSort(v: unknown): v is SortOption {
  return VALID_SORTS.includes(v as SortOption)
}

export function isValidYearRange(v: unknown): v is YearRange {
  return VALID_YEARS.includes(v as YearRange)
}

// ── Fetch with module-level cache ──────────────────────────────────

let feedCache: Promise<Entry[]> | null = null

export async function fetchFeed(): Promise<Entry[]> {
  if (!feedCache) {
    feedCache = fetch('/feed/sample.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch feed: ${res.statusText}`)
        return res.json() as Promise<{ entries: Entry[] }>
      })
      .then((data) => data.entries)
      .catch((err: unknown) => {
        feedCache = null
        throw err
      })
  }
  return feedCache
}
