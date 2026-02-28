# DEMO Streaming — Stan Web Coding Challenge

A responsive streaming catalogue app built with React, TypeScript, and Vite.

---

## Setup & Run Instructions

### Prerequisites

- Node.js 18+ and npm 9+

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Run tests

```bash
npm test
```

To run in watch mode:

```bash
npm run test:watch
```

### Build for production

```bash
npm run build
```

The deployable output is placed in the `dist/` folder with `index.html` as the entry point.

### Preview the production build

```bash
npm run preview
```

---

## Application Pages

| Route | Description |
|-------|-------------|
| `/` | Home page — two navigation tiles linking to Series and Movies |
| `/series` | Popular Series — filtered, sorted poster grid |
| `/movies` | Popular Movies — filtered, sorted poster grid |

---

## Technical & Architectural Choices

### Vite + React + TypeScript

Vite was chosen as the build tool because it offers near-instant dev server startup via native ES modules, fast HMR, and a zero-config TypeScript setup. React was chosen per the challenge brief; TypeScript adds type safety and makes data-shape contracts explicit (see `src/utils/types.ts`).

### TanStack Router

TanStack Router was chosen over React Router because it is fully type-safe from route definition through to `Link` components — mismatched route paths are caught at compile time, not runtime. The route tree is defined in a single `src/router.ts` file, keeping routing co-located and easy to extend.

### Plain CSS Modules

No third-party CSS framework was used, per the challenge constraint. CSS Modules provide locally-scoped class names without a runtime, keeping the stylesheet simple and free of naming collisions. A Google Fonts import for *Raleway* matches the brand aesthetic shown in the design screens.

### Component Architecture

```
src/
├── components/
│   ├── ErrorMessage/     – Accessible error state (role="alert")
│   ├── Footer/           – App footer with social & store links
│   ├── Header/           – Blue-gradient navigation bar
│   ├── LoadingSpinner/   – Accessible loading state (role="status")
│   ├── PageLayout/       – Shared layout: Header + sub-header + main + Footer
│   ├── PosterGrid/       – Responsive CSS Grid of poster tiles
│   └── Tile/             – PosterTile (grid item) and NavTile (home page)
├── pages/
│   ├── HomePage.tsx
│   ├── SeriesPage.tsx
│   └── MoviesPage.tsx
├── utils/
│   ├── types.ts          – Shared TypeScript interfaces
│   ├── feed.ts           – filterAndSortEntries() + fetchFeed()
│   └── useFeed.ts        – Custom hook: loading / error / data states
└── router.ts             – TanStack Router route tree
```

### Data Processing (`src/utils/feed.ts`)

The `filterAndSortEntries` function is a pure function that:
1. Filters by `programType` (`series` | `movie`)
2. Filters out entries with `releaseYear < 2010`
3. Sorts alphabetically by `title` using `localeCompare` (handles non-ASCII titles correctly)
4. Slices to the first 21 results

Keeping this logic in a pure function makes it trivial to test in isolation without any React rendering overhead.

### `useFeed` Custom Hook

Encapsulates the fetch lifecycle (loading → success | error) with cleanup via a `cancelled` flag that prevents state updates on unmounted components.

### Testing: Vitest + React Testing Library

Vitest integrates natively with Vite — the same transform pipeline is reused with no extra configuration. React Testing Library encourages testing from the user's perspective (querying by accessible role/text) rather than implementation details. There are **20 tests** across 5 test files.

---

## Potential Improvements

### With more time, I would:

1. **Route-level data loading** — Move the `fetchFeed` call into TanStack Router's `loader` functions. This starts the network request before the component renders, avoids loading-state flicker, and integrates with the router's built-in pending/error UI.

2. **Request deduplication / caching** — The series and movies pages both fetch the same JSON file. Adding a simple module-level cache (or integrating TanStack Query) would ensure the feed is only fetched once per session and reused across navigations.

3. **Image lazy loading with a placeholder skeleton** — Currently images show a broken state until they load. A CSS skeleton shimmer (animated gradient) would provide a polished perceived-performance improvement.

4. **Accessibility audit** — Run axe-core / Lighthouse to audit colour contrast, focus management, and keyboard navigation, particularly for the poster grid tiles.

5. **Error boundary** — Wrap the route components in a React Error Boundary so unexpected rendering errors are caught gracefully rather than crashing the whole page.

6. **Pagination or virtual scrolling** — The challenge limits output to 21 items, but a real catalogue would have hundreds. A windowed list (`react-window`) or infinite scroll would be appropriate at scale.

7. **End-to-end tests** — Add Playwright tests to assert the full user journey: landing on home, clicking "Popular Series", seeing the grid load, and verifying titles are correct.
