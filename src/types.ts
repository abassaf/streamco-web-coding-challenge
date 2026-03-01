export interface FeedEntry {
  title: string
  description: string
  programType: 'series' | 'movie'
  images: {
    'Poster Art': {
      url: string
      width: number
      height: number
    }
  }
  releaseYear: number
}

export interface FeedResponse {
  total: number
  entries: FeedEntry[]
}
