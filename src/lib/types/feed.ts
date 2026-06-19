export interface FeedEntry {
  title: string;
  description: string;
  programType: 'series' | 'movie';
  images: {
    'Poster Art': {
      url: string;
      width: number;
      height: number;
    };
  };
  releaseYear: number;
}

export interface FeedData {
  total: number;
  entries: FeedEntry[];
}
