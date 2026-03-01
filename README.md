# DEMO Streaming

React app for the Stan Web Coding Challenge. Browse popular series and movies from a JSON feed.

## Setup

```bash
nvm use          # Node 20
npm install
npm run dev      # localhost:5173
npm run build    # dist/
npm test         # vitest
```

## Stack

- Vite + React 19 + TypeScript
- TanStack Router for client-side routing
- Vitest + React Testing Library
- Plain CSS (no frameworks)

## Architecture

```
src/
  components/   # Header, Footer, Layout, PosterGrid, PosterTile, Modal,
                # LoadingSpinner, SearchInput, ErrorMessage, ErrorBoundary
  pages/        # HomePage, SeriesPage, MoviesPage, ComingSoonPage
  hooks/        # useFeed, useDebounce, useTitle
  utils/        # feed.ts (fetch + filter logic)
  types.ts      # FeedEntry, FeedResponse
```

Data fetching happens in `useFeed(type, search)` which pulls `/feed/sample.json`, filters by programType + releaseYear >= 2010, sorts by title, applies search, and takes the first 21 results.

## Features

- Responsive poster grid with hover/focus states
- Debounced search (300ms) on catalogue pages
- Details modal with focus trap, Escape close, backdrop dismiss
- Skeleton loading shimmer cards
- Sticky header with active nav underline
- Skip-to-content, error boundary with retry
- Footer with social links and store badges

## Technical Decisions

- **TanStack Router** — better TypeScript support than React Router for type-safe params
- **Plain CSS** — keeps things simple, no runtime overhead for a small app
- **No state library** — `useFeed` handles everything, no need for Redux
- **Vitest** — native ESM, same config as Vite

## Improvements I'd Make

- Add `React.lazy` code splitting for route-level lazy loading
- Server-side rendering or static generation for SEO
- E2E tests with Playwright
- Pagination or infinite scroll instead of fixed 21 limit
- Better image optimization (srcset, WebP)

## Testing

44 tests across 10 files. Run with `npm test`.
