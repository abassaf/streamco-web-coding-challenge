import type { Entry, ProgramType } from './types'

const MIN_RELEASE_YEAR = 2010
const MAX_ENTRIES = 21

export function filterAndSortEntries(entries: Entry[], programType: ProgramType): Entry[] {
  return entries
    .filter((e) => e.programType === programType && e.releaseYear >= MIN_RELEASE_YEAR)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, MAX_ENTRIES)
}

export async function fetchFeed(): Promise<Entry[]> {
  const response = await fetch('/feed/sample.json')
  if (!response.ok) {
    throw new Error(`Failed to fetch feed: ${response.statusText}`)
  }
  const data = await response.json() as { entries: Entry[] }
  return data.entries
}
