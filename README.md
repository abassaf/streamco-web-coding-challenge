# Stan Web Coding Challenge

> Welcome to the Stan Web Coding Challenge!

## Overview

To complete this challenge, you will need to write a simple [Svelte](https://svelte.dev/), [React](https://react.dev/), or equivalent web app.

The purpose of this challenge is to assess your **skills and approach to composing a simple web app** given a set of screens and an API feed. We will also assess the **generated HTML, CSS, and JS** output.

This challenge is expected to take around 2-4 hours.

## The Challenge

It's pretty simple. Using the provided screens as a reference, you will need to build a set of components to render the app. You'll also need to request a JSON feed, filter that data, and use the relevant fields.

Although this is a basic exercise, we'll be looking for **simple, well-designed, performant, and tested code** in the submission.

Please include a `README` with the setup instructions, and any tests or other documentation you created as part of your solution.

You may also add the following information to your `README`:

- How did you decide on the technical and architectural choices used as part of your solution?
- Are there any improvements you could make to your submission?
- What would you do differently if you were allocated more time?

## Details

You will need to build the following 3 pages:

- A "Home" page
- A "Series" page
- A "Movies" page

The deployable solution should be built in a folder named **`dist`** with an entry point file of **`index.html`**.

Please create components for each part of the page (eg. header, content, footer, etc).
Assets are provided in the `assets` folder.

The pages should also be usable on mobile and tablet devices.

You can assume that you do not have to support legacy browsers without features such as `fetch` or `flexbox`.

### "Home" Page

Refer to the [screens/1-home.jpg](./screens/1-home.jpg) screen.

This will be your `index.html` screen.

You will need to display 2 tiles, which link to the "Series" page and the "Movies" page.

### "Series" and "Movies" Pages

Refer to the [screens/2-series.jpg](./screens/2-series.jpg) and [screens/3-movies.jpg](./screens/3-movies.jpg) screens.

For each page you will need to fetch this JSON feed [feed/sample.json](https://raw.githubusercontent.com/StreamCo/react-coding-challenge/master/feed/sample.json), then:

- Display the first 21 `entries`
- Where the entry has a `releaseYear` attribute value >= `2010`
- Sorted by the `title` attribute value in ascending alphanumeric order

For the "Series" page filter on:

- Where the entry has a `programType` attribute value of `series`

For the "Movies" page filter on:

- Where the entry has a `programType` attribute value of `movie`

The attributes you should use to display the entries are:

- `title`
- `images` → `Poster Art` → `url`

You will also need to handle the loading and error states of fetching the JSON feed:

- "Loading" state [screens/1.1-loading.jpg](./screens/1.1-loading.jpg)
- "Error" state [screens/1.2-error.jpg](./screens/1.2-error.jpg)

## FAQ

### What language, framework, build tool... should I use?

You may use whatever you like as long as the solution is built using [Svelte](https://svelte.dev/), [React](https://react.dev/), or an equivalent library.

We prefer the use of [TypeScript](https://www.typescriptlang.org/).

We prefer it if you did not use any third party CSS frameworks.

We also prefer the use of minimal dependencies.

## Useful Links

- [Bitbucket](https://bitbucket.org/) - Source code hosting, with free private repositories for small teams.
- [Google Fonts - Raleway](https://fonts.google.com/?selection.family=Raleway)
- [Svelte](https://svelte.dev/)
- [React](https://react.dev/)

## Other Notes

Please send through any other code or projects that you're proud of and would like to share with us.

Any feedback on the coding challenge once you're done is also appreciated!

---

# Solution

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts a local development server with hot reload at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

Produces a static site in the `dist/` directory, ready for deployment. The entry point is `dist/index.html`.

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing.

### Run Tests

```bash
npm run test
```

Runs the test suite using Vitest.

### Type Check

```bash
npm run check
```

Runs SvelteCheck for TypeScript type checking.

## Technical Choices

### Framework: SvelteKit with Static Adapter

SvelteKit was chosen for its excellent developer experience, built-in file-based routing, and ability to produce fully static sites via `@sveltejs/adapter-static`. The static adapter generates a lightweight SPA with client-side navigation, resulting in minimal bundle size and fast page transitions.

### TypeScript

Full TypeScript support provides type safety for the feed data model, API service, and component props. This catches errors at compile time and improves code maintainability.

### Custom CSS (No Frameworks)

All styling is written in plain CSS with CSS custom properties (variables) for theming. This keeps the bundle small and gives full control over the visual design without framework overhead.

### Component Architecture

- **`+layout.svelte`** — Wraps every page with Header, main content area, and Footer
- **`Header.svelte`** — Sticky navigation bar with logo and page links
- **`Footer.svelte`** — Social media links and app store badges
- **`+page.svelte`** (Home) — Two tiles linking to Series and Movies
- **`series/+page.svelte`** — Fetches and displays filtered series entries
- **`movies/+page.svelte`** — Fetches and displays filtered movie entries

### Data Flow

The `api.ts` service module handles fetching the remote JSON feed and provides a pure `filterEntries` function that filters by program type, minimum release year (>= 2010), sorts alphabetically by title, and limits to 21 results. This separation of concerns makes the filtering logic easily testable.

## Testing

Tests are written with Vitest and cover the `filterEntries` utility function:

- Filtering by program type (series vs movie)
- Filtering by minimum release year
- Alphabetical sorting by title
- Limiting results to 21 entries
- Integration tests against the actual sample data

## Potential Improvements

1. **Server-side data loading** — Use SvelteKit `load` functions to prefetch feed data during prerendering, eliminating the client-side loading spinner for initial page visits.
2. **Image optimization** — Implement lazy loading with placeholder images and responsive `srcset` for poster art.
3. **Error boundary** — Add a custom error page (`+error.svelte`) for unexpected runtime errors.
4. **Search functionality** — Add a search bar to filter entries by title.
5. **Pagination** — For datasets larger than 21 entries, implement pagination or infinite scroll.
6. **Accessibility** — Add keyboard navigation, focus management, and ARIA live regions for loading states.
7. **More comprehensive tests** — Add component-level tests and visual regression tests.
