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
