import type { FeedData, FeedEntry } from '$lib/types/feed';

const FEED_URL =
  'https://raw.githubusercontent.com/StreamCo/react-coding-challenge/master/feed/sample.json';

const MIN_RELEASE_YEAR = 2010;
const MAX_ENTRIES = 21;

export function filterEntries(entries: FeedEntry[], programType: 'series' | 'movie'): FeedEntry[] {
  return entries
    .filter((entry) => entry.programType === programType && entry.releaseYear >= MIN_RELEASE_YEAR)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, MAX_ENTRIES);
}

export async function fetchFeed(): Promise<FeedData> {
  try {
    const response = await fetch(FEED_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch {
    throw new Error('Failed to fetch feed data');
  }
}
