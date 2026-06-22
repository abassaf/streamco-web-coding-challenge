import { describe, it, expect } from 'vitest';
import { filterEntries } from '$lib/services/api';
import type { FeedEntry } from '$lib/types/feed';
import sampleData from '../../../feed/sample.json';

describe('filterEntries', () => {
  const entries: FeedEntry[] = [
    {
      title: 'Alpha',
      description: '',
      programType: 'series',
      images: { 'Poster Art': { url: '', width: 0, height: 0 } },
      releaseYear: 2020
    },
    {
      title: 'Beta',
      description: '',
      programType: 'series',
      images: { 'Poster Art': { url: '', width: 0, height: 0 } },
      releaseYear: 2005
    },
    {
      title: 'Gamma',
      description: '',
      programType: 'movie',
      images: { 'Poster Art': { url: '', width: 0, height: 0 } },
      releaseYear: 2015
    },
    {
      title: 'Delta',
      description: '',
      programType: 'series',
      images: { 'Poster Art': { url: '', width: 0, height: 0 } },
      releaseYear: 2010
    }
  ];

  it('filters by program type', () => {
    const series = filterEntries(entries, 'series');
    expect(series.every((e) => e.programType === 'series')).toBe(true);
    expect(series.length).toBe(2);
  });

  it('filters by minimum release year (>= 2010)', () => {
    const series = filterEntries(entries, 'series');
    expect(series.every((e) => e.releaseYear >= 2010)).toBe(true);
    expect(series.length).toBe(2);
    expect(series[0].title).toBe('Alpha');
    expect(series[1].title).toBe('Delta');
  });

  it('sorts by title ascending', () => {
    const mixed: FeedEntry[] = [
      {
        title: 'Zebra',
        description: '',
        programType: 'movie',
        images: { 'Poster Art': { url: '', width: 0, height: 0 } },
        releaseYear: 2020
      },
      {
        title: 'Apple',
        description: '',
        programType: 'movie',
        images: { 'Poster Art': { url: '', width: 0, height: 0 } },
        releaseYear: 2020
      },
      {
        title: 'Mango',
        description: '',
        programType: 'movie',
        images: { 'Poster Art': { url: '', width: 0, height: 0 } },
        releaseYear: 2020
      }
    ];
    const result = filterEntries(mixed, 'movie');
    expect(result.map((e) => e.title)).toEqual(['Apple', 'Mango', 'Zebra']);
  });

  it('returns all entries when more than 21', () => {
    const many: FeedEntry[] = Array.from({ length: 30 }, (_, i) => ({
      title: `Show ${String(i).padStart(2, '0')}`,
      description: '',
      programType: 'series' as const,
      images: { 'Poster Art': { url: '', width: 0, height: 0 } },
      releaseYear: 2020
    }));
    const result = filterEntries(many, 'series');
    expect(result.length).toBe(30);
  });

  it('returns correct results for sample data - series', () => {
    const result = filterEntries(sampleData.entries, 'series');
    expect(result.every((e) => e.programType === 'series')).toBe(true);
    expect(result.every((e) => e.releaseYear >= 2010)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    const titles = result.map((e) => e.title);
    expect(titles).toEqual(titles.slice().sort((a, b) => a.localeCompare(b)));
  });

  it('returns correct results for sample data - movies', () => {
    const result = filterEntries(sampleData.entries, 'movie');
    expect(result.every((e) => e.programType === 'movie')).toBe(true);
    expect(result.every((e) => e.releaseYear >= 2010)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    const titles = result.map((e) => e.title);
    expect(titles).toEqual(titles.slice().sort((a, b) => a.localeCompare(b)));
  });
});
