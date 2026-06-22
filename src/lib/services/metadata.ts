import type { FeedEntry } from '$lib/types/feed';

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  name: string;
  character: string;
}

export interface Season {
  number: number;
  title: string;
  episodeCount: number;
  overview: string;
  year: number;
  episodes: Episode[];
}

export interface Episode {
  number: number;
  title: string;
  overview: string;
  runtime: number;
  airDate: string;
}

export interface EntryMetadata {
  tagline: string;
  synopsis: string;
  rating: number;
  voteCount: number;
  genres: Genre[];
  cast: CastMember[];
  runtime: number;
  contentRating: string;
  studio: string;
  language: string;
  seasons?: Season[];
}

const GENRES_MOVIE = [
  { id: 1, name: 'Action' },
  { id: 2, name: 'Adventure' },
  { id: 3, name: 'Comedy' },
  { id: 4, name: 'Drama' },
  { id: 5, name: 'Thriller' },
  { id: 6, name: 'Sci-Fi' },
  { id: 7, name: 'Horror' },
  { id: 8, name: 'Romance' },
  { id: 9, name: 'Mystery' },
  { id: 10, name: 'Fantasy' },
  { id: 11, name: 'Animation' },
  { id: 12, name: 'Documentary' },
  { id: 13, name: 'Crime' },
  { id: 14, name: 'Family' },
  { id: 15, name: 'War' },
];

const GENRES_SERIES = [
  { id: 20, name: 'Drama' },
  { id: 21, name: 'Comedy' },
  { id: 22, name: 'Crime' },
  { id: 23, name: 'Sci-Fi & Fantasy' },
  { id: 24, name: 'Action & Adventure' },
  { id: 25, name: 'Mystery' },
  { id: 26, name: 'Thriller' },
  { id: 27, name: 'Documentary' },
  { id: 28, name: 'Animation' },
  { id: 29, name: 'Family' },
  { id: 30, name: 'Soap' },
  { id: 31, name: 'Talk' },
  { id: 32, name: 'Western' },
];

const FIRST_NAMES_M = ['James', 'Robert', 'Michael', 'John', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles', 'Christopher', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth', 'Kevin', 'Brian', 'George', 'Timothy', 'Ronald'];
const FIRST_NAMES_F = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Lisa', 'Nancy', 'Betty', 'Margaret', 'Sandra', 'Ashley', 'Dorothy', 'Kimberly', 'Emily', 'Donna', 'Michelle', 'Carol', 'Amanda', 'Melissa', 'Deborah'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris'];

const CHARACTERS_M = ['Detective', 'Captain', 'Professor', 'Dr.', 'Agent', 'Chief', 'Senator', 'Judge', 'Mayor', 'Officer', 'Specialist', 'Commander', 'Director', 'Analyst', 'Consultant'];
const CHARACTERS_F = ['Detective', 'Captain', 'Professor', 'Dr.', 'Agent', 'Chief', 'Senator', 'Judge', 'Mayor', 'Officer', 'Specialist', 'Commander', 'Director', 'Analyst', 'Consultant'];

const SYNOPSIS_TEMPLATES = [
  "When {trigger}, {protagonist} must navigate a world of {setting} where nothing is as it seems. Along the way, they uncover {twist} that changes everything they thought they knew.",
  "In a gripping tale of {theme}, {protagonist} faces impossible choices between {choice_a} and {choice_b}. As the stakes escalate, only one thing is certain: there are no easy answers.",
  "Set against the backdrop of {setting}, this compelling story follows {protagonist} as they confront {conflict}. What begins as a personal journey becomes something far greater.",
  "After {trigger}, {protagonist} discovers that {twist}. Racing against time, they must {goal} before it's too late.",
  "A powerful exploration of {theme} that challenges everything we think we know about {subject}. Through the eyes of {protagonist}, we witness a story that resonates long after the final scene.",
];

const TRIGGERS = ['a devastating betrayal', 'an unexpected discovery', 'a mysterious disappearance', 'a chance encounter', 'a shocking revelation', 'a life-altering event', 'a hidden truth comes to light'];
const SETTINGS = ['corrupt power structures', 'the criminal underworld', 'a small town with dark secrets', 'the cutthroat world of high finance', 'a world on the brink of change', 'the shadows of political intrigue', 'a community torn apart by secrets'];
const TWISTS = ['a hidden conspiracy', 'a secret that threatens to destroy everything', 'an alliance with an unlikely enemy', 'the truth behind a decades-old mystery', 'a betrayal from within'];
const THEMES = ['redemption and forgiveness', 'justice and morality', 'love and loss', 'power and corruption', 'identity and belonging', 'family and loyalty'];
const CHOICES_A = ['duty', 'truth', 'love', 'justice', 'family', 'honor'];
const CHOICES_B = ['survival', 'secrets', 'power', 'revenge', 'freedom', 'loyalty'];
const CONFLICTS = ['their deepest fears', 'a system rigged against them', 'the people they trust most', 'a past they can\'t escape', 'forces beyond their control'];
const GOALS = ['expose the truth', 'protect those they love', 'bring justice to the innocent', 'uncover the conspiracy', 'save everything they hold dear'];
const SUBJECTS = ['human nature', 'the justice system', 'family dynamics', 'the cost of ambition', 'the price of truth'];

const PROTAGONISTS = ['a determined protagonist', 'an unlikely hero', 'someone with nothing left to lose', 'a person fighting against the odds'];

const STUDIOS = ['Streamco Originals', 'HBO Production', 'Netflix Studios', 'Universal Television', 'Warner Bros. Television', 'Sony Pictures Television', 'ABC Signature', 'AMC Studios', 'FX Productions', 'Showtime Networks'];

const EPISODE_TITLES = [
  'Pilot', 'The Beginning', 'New World', 'Crossroads', 'Revelations',
  'Breaking Point', 'No Turning Back', 'The Reckoning', 'Fallout', 'Endgame',
  'Awakening', 'The Truth', 'Shadows', 'Conspiracy', 'Reunion',
  'Betrayal', 'Redemption', 'Sacrifice', 'Resolution', 'Legacy',
  'The Setup', 'Unraveling', 'Convergence', 'Aftermath', 'Countdown',
  'Infiltration', 'Exposure', 'Revelation', 'Climax', 'Denouement',
];

function seededRandom(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = ((h << 5) - h + seed.charCodeAt(i)) | 0;
  }
  return () => {
    h = (h * 1664525 + 1013904223) | 0;
    return (h >>> 0) / 4294967296;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function generateCast(rand: () => number, count: number): CastMember[] {
  const cast: CastMember[] = [];
  const usedNames = new Set<string>();
  for (let i = 0; i < count; i++) {
    let name: string;
    do {
      const firstNames = rand() > 0.5 ? FIRST_NAMES_M : FIRST_NAMES_F;
      name = `${pick(firstNames, rand)} ${pick(LAST_NAMES, rand)}`;
    } while (usedNames.has(name));
    usedNames.add(name);
    const chars = rand() > 0.5 ? CHARACTERS_M : CHARACTERS_F;
    const charName = `${pick(chars, rand)} ${pick(LAST_NAMES, rand)}`;
    cast.push({ name, character: charName });
  }
  return cast;
}

function generateSynopsis(title: string, rand: () => number): string {
  const template = pick(SYNOPSIS_TEMPLATES, rand);
  return template
    .replace('{trigger}', pick(TRIGGERS, rand))
    .replace('{protagonist}', pick(PROTAGONISTS, rand))
    .replace('{setting}', pick(SETTINGS, rand))
    .replace('{twist}', pick(TWISTS, rand))
    .replace('{theme}', pick(THEMES, rand))
    .replace('{choice_a}', pick(CHOICES_A, rand))
    .replace('{choice_b}', pick(CHOICES_B, rand))
    .replace('{conflict}', pick(CONFLICTS, rand))
    .replace('{goal}', pick(GOALS, rand))
    .replace('{subject}', pick(SUBJECTS, rand));
}

function generateEpisodes(seasonNum: number, count: number, year: number, rand: () => number): Episode[] {
  const episodes: Episode[] = [];
  const startMonth = 1 + Math.floor(rand() * 6);
  for (let i = 0; i < count; i++) {
    const month = Math.min(startMonth + i, 12);
    episodes.push({
      number: i + 1,
      title: pick(EPISODE_TITLES, rand),
      overview: generateSynopsis(`S${seasonNum}E${i + 1}`, rand),
      runtime: 40 + Math.floor(rand() * 25),
      airDate: `${year}-${String(month).padStart(2, '0')}-${String(1 + Math.floor(rand() * 28)).padStart(2, '0')}`,
    });
  }
  return episodes;
}

function generateSeasons(numSeasons: number, startYear: number, rand: () => number): Season[] {
  const seasons: Season[] = [];
  for (let i = 0; i < numSeasons; i++) {
    const epCount = 8 + Math.floor(rand() * 8);
    seasons.push({
      number: i + 1,
      title: `Season ${i + 1}`,
      episodeCount: epCount,
      overview: generateSynopsis(`Season ${i + 1}`, rand),
      year: startYear + i,
      episodes: generateEpisodes(i + 1, epCount, startYear + i, rand),
    });
  }
  return seasons;
}

function hashTitle(title: string): number {
  let h = 0;
  for (let i = 0; i < title.length; i++) {
    h = ((h << 5) - h + title.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// Verified Stan watch URLs (catalog changes over time; homepage fallback for rest)
const STAN_URLS: Record<string, string> = {
  // Series
  'Rake': 'https://www.stan.com.au/watch/rake',
  'Better Call Saul': 'https://www.stan.com.au/watch/better-call-saul',
  'Billions': 'https://www.stan.com.au/watch/billions',
  'Dr. Death': 'https://www.stan.com.au/watch/dr-death',
  'Gangs of London': 'https://www.stan.com.au/watch/gangs-of-london',
  'Hacks': 'https://www.stan.com.au/watch/hacks',
  'Power': 'https://www.stan.com.au/watch/power',
  'Yellowstone': 'https://www.stan.com.au/watch/yellowstone',
  'Top Gear': 'https://www.stan.com.au/watch/top-gear',
  'Hey Duggee': 'https://www.stan.com.au/watch/hey-duggee',
  'Station Eleven': 'https://www.stan.com.au/watch/station-eleven',
  'The Tourist': 'https://www.stan.com.au/watch/the-tourist',
  'Wolf Creek': 'https://www.stan.com.au/watch/wolf-creek',
  'Show Me The Money': 'https://www.stan.com.au/watch/show-me-the-money',
  'The Resort': 'https://www.stan.com.au/watch/the-resort',
  'Billy the Kid': 'https://www.stan.com.au/watch/billy-the-kid',
  'The Lazarus Project': 'https://www.stan.com.au/watch/the-lazarus-project',
  'The Gloaming': 'https://www.stan.com.au/watch/the-gloaming',
  'Eden': 'https://www.stan.com.au/watch/eden',
  'Bump': 'https://www.stan.com.au/watch/bump',
  'The Commons': 'https://www.stan.com.au/watch/the-commons',
  'Bloom': 'https://www.stan.com.au/watch/bloom',
  'Wolf Like Me': 'https://www.stan.com.au/watch/wolf-like-me',
  'The Octonauts': 'https://www.stan.com.au/watch/the-octonauts',
  'The Other Guy': 'https://www.stan.com.au/watch/the-other-guy',
  'No Activity': 'https://www.stan.com.au/watch/no-activity',
  'Dom And Adrian 2020': 'https://www.stan.com.au/watch/dom-and-adrian-2020',
  "RuPaul's Drag Race Down Under": 'https://www.stan.com.au/watch/rupauls-drag-race-down-under',
  'Power Book II: Ghost': 'https://www.stan.com.au/watch/power-book-ii-ghost',
  'Power Book III: Raising Kanan': 'https://www.stan.com.au/watch/power-book-iii-raising-kanan',
  'Power Book IV: Force': 'https://www.stan.com.au/watch/power-book-iv-force',
  // Movies
  '12 Strong': 'https://www.stan.com.au/watch/12-strong-2018',
  '21 Bridges': 'https://www.stan.com.au/watch/21-bridges-2019',
  'I Am Woman': 'https://www.stan.com.au/watch/i-am-woman-2019',
  'I, Tonya': 'https://www.stan.com.au/watch/i-tonya-2017',
  'John Wick': 'https://www.stan.com.au/watch/john-wick-2014',
  'Joker': 'https://www.stan.com.au/watch/joker-2019',
  'Mad Max: Fury Road': 'https://www.stan.com.au/watch/mad-max-fury-road-2015',
  'No Activity: The Night Before Christmas': 'https://www.stan.com.au/watch/no-activity-the-night-before-christmas-2018',
  'Relic': 'https://www.stan.com.au/watch/relic-2020',
  'The Lego Movie': 'https://www.stan.com.au/watch/the-lego-movie-2014',
  'The Second': 'https://www.stan.com.au/watch/the-second',
  'The Wolf of Wall Street': 'https://www.stan.com.au/watch/the-wolf-of-wall-street-2014',
  'True History of the Kelly Gang': 'https://www.stan.com.au/watch/true-history-of-the-kelly-gang',
  'Wonder': 'https://www.stan.com.au/watch/wonder-2017',
  'Gold': 'https://www.stan.com.au/watch/gold-2022',
};

export function getStanUrl(title: string): string {
  const url = STAN_URLS[title];
  if (url) return url;
  // Fallback: Stan homepage (search is client-side only, ?q= param is ignored)
  return 'https://www.stan.com.au';
}

export function generateMetadata(entry: FeedEntry): EntryMetadata {
  const rand = seededRandom(`${entry.title}-${entry.releaseYear}`);
  const hash = hashTitle(entry.title);

  const numGenres = 2 + (hash % 3);
  const genrePool = entry.programType === 'movie' ? GENRES_MOVIE : GENRES_SERIES;
  const selectedGenres: Genre[] = [];
  const usedIds = new Set<number>();
  for (let i = 0; i < numGenres; i++) {
    let genre: Genre;
    do {
      genre = genrePool[Math.floor(rand() * genrePool.length)];
    } while (usedIds.has(genre.id));
    usedIds.add(genre.id);
    selectedGenres.push(genre);
  }

  const rating = 5.5 + rand() * 3.5;
  const voteCount = 500 + Math.floor(rand() * 50000);
  const castCount = 4 + (hash % 5);
  const runtime = entry.programType === 'movie'
    ? 85 + Math.floor(rand() * 75)
    : 40 + Math.floor(rand() * 25);

  const contentRatings = ['PG', 'PG-13', 'R', 'TV-14', 'TV-MA'];
  const cr = entry.programType === 'movie'
    ? ['PG', 'PG-13', 'R'][Math.floor(rand() * 3)]
    : ['TV-14', 'TV-MA'][Math.floor(rand() * 2)];

  const taglines = [
    'Every story has a side that\'s never told.',
    'The truth is the greatest danger of all.',
    'Some secrets are meant to be buried.',
    'In a world of lies, truth is the ultimate rebellion.',
    'What happens when the people you trust become your greatest threat?',
    'Not everything that shines is gold.',
    'When the past catches up, there\'s no running.',
    'One choice. Infinite consequences.',
  ];

  const numSeasons = entry.programType === 'series'
    ? 1 + (hash % 6)
    : undefined;

  return {
    tagline: pick(taglines, rand),
    synopsis: generateSynopsis(entry.title, rand),
    rating: Math.round(rating * 10) / 10,
    voteCount,
    genres: selectedGenres,
    cast: generateCast(rand, castCount),
    runtime,
    contentRating: cr,
    studio: pick(STUDIOS, rand),
    language: 'English',
    seasons: numSeasons ? generateSeasons(numSeasons, Math.max(entry.releaseYear - 2, 2010), rand) : undefined,
  };
}
