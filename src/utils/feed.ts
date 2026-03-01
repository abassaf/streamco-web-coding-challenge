import type { FeedEntry, FeedResponse } from '../types'

const FEED_URL = '/feed/sample.json'

export async function fetchFeed(): Promise<FeedEntry[]> {
  const res = await fetch(FEED_URL)
  if (!res.ok) throw new Error(`Failed to fetch feed: ${res.status}`)
  const data: FeedResponse = await res.json()
  return data.entries
}

export function getEntriesByType(
  entries: FeedEntry[],
  type: 'series' | 'movie',
  search = '',
): FeedEntry[] {
  let filtered = entries
    .filter((e) => e.programType === type && e.releaseYear >= 2010)
    .sort((a, b) => a.title.localeCompare(b.title))

  if (search.trim()) {
    const q = search.toLowerCase()
    filtered = filtered.filter((e) => e.title.toLowerCase().includes(q))
  }

  return filtered.slice(0, 21)
}
