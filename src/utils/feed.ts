import type { Entry, ProgramType } from './types'

const MIN_RELEASE_YEAR = 2010
const MAX_ENTRIES = 21

export function filterAndSortEntries(entries: Entry[], programType: ProgramType): Entry[] {
  return entries
    .filter((e) => e.programType === programType && e.releaseYear >= MIN_RELEASE_YEAR)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, MAX_ENTRIES)
}

// Module-level cache — the feed JSON is fetched at most once per session.
let feedCache: Promise<Entry[]> | null = null

export async function fetchFeed(): Promise<Entry[]> {
  if (!feedCache) {
    feedCache = fetch('/feed/sample.json').then((res) => {
      if (!res.ok) throw new Error(`Failed to fetch feed: ${res.statusText}`)
      return res.json() as Promise<{ entries: Entry[] }>
    }).then((data) => data.entries)
      .catch((err: unknown) => {
        // Clear the cache so a retry is possible after an error
        feedCache = null
        throw err
      })
  }
  return feedCache
}
