export interface PosterArt {
  url: string
  width: number
  height: number
}

export interface Entry {
  title: string
  description: string
  programType: 'series' | 'movie'
  images: {
    'Poster Art': PosterArt
  }
  releaseYear: number
}

export interface Feed {
  total: number
  entries: Entry[]
}

export type ProgramType = 'series' | 'movie'

export type SortOption = 'az' | 'za' | 'newest' | 'oldest' | 'top-rated'

export type StarRating = 1 | 2 | 3 | 4 | 5

export interface Ratings {
  [title: string]: StarRating
}

export type YearRange = 'all' | '2020s' | '2015-2019' | '2010-2014'

export interface CatalogueSearch {
  q: string
  sort: SortOption
  year: YearRange
}

export interface ToastItem {
  id: number
  message: string
}

export type ViewMode = 'grid' | 'list'
