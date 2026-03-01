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
): FeedEntry[] {
  return entries
    .filter((e) => e.programType === type && e.releaseYear >= 2010)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, 21)
}
