export interface TmdbSearchResult {
  id: number;
  title?: string;
  name?: string;
  year: number;
  mediaType: 'movie' | 'tv';
  posterPath?: string;
  backdropPath?: string;
  popularity: number;
}

export interface TmdbMovieDetail {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  releaseDate: string;
  runtime: number;
  voteAverage: number;
  voteCount: number;
  genres: { id: number; name: string }[];
  backdropPath: string;
  posterPath: string;
  cast: TmdbCastMember[];
  productionCompanies: { name: string }[];
  spokenLanguages: { english_name: string }[];
  similar: TmdbSimilarItem[];
}

export interface TmdbSeriesDetail {
  id: number;
  name: string;
  tagline: string;
  overview: string;
  firstAirDate: string;
  voteAverage: number;
  voteCount: number;
  genres: { id: number; name: string }[];
  backdropPath: string;
  posterPath: string;
  cast: TmdbCastMember[];
  productionCompanies: { name: string }[];
  numberOfSeasons: number;
  numberOfEpisodes: number;
  seasons: TmdbSeason[];
  similar: TmdbSimilarItem[];
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profilePath?: string;
}

export interface TmdbSeason {
  seasonNumber: number;
  name: string;
  episodeCount: number;
  overview: string;
  airDate: string;
  episodes: TmdbEpisode[];
}

export interface TmdbEpisode {
  episodeNumber: number;
  name: string;
  overview: string;
  stillPath?: string;
  airDate: string;
  runtime: number;
}

export interface TmdbSimilarItem {
  id: number;
  title?: string;
  name?: string;
  posterPath?: string;
  year: number;
  mediaType: 'movie' | 'tv';
}

export interface EnrichedEntry {
  feed: FeedEntry;
  tmdb?: TmdbMovieDetail | TmdbSeriesDetail;
  tmdbId?: number;
}

import type { FeedEntry } from '$lib/types/feed';
