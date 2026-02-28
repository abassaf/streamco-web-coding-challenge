import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router'
import { HomePage } from './pages/HomePage'
import { SeriesPage } from './pages/SeriesPage'
import { MoviesPage } from './pages/MoviesPage'
import { MyListPage } from './pages/MyListPage'
import { EntryPage } from './pages/EntryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { isValidSort, isValidYearRange } from './utils/feed'
import type { CatalogueSearch } from './utils/types'

const rootRoute = createRootRoute({
  notFoundComponent: NotFoundPage,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

function validateCatalogueSearch(search: Record<string, unknown>): CatalogueSearch {
  return {
    q:    typeof search.q === 'string' ? search.q : '',
    sort: isValidSort(search.sort)        ? search.sort : 'az',
    year: isValidYearRange(search.year)   ? search.year : 'all',
  }
}

const seriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/series',
  component: SeriesPage,
  validateSearch: validateCatalogueSearch,
})

const moviesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/movies',
  component: MoviesPage,
  validateSearch: validateCatalogueSearch,
})

const myListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/my-list',
  component: MyListPage,
  validateSearch: validateCatalogueSearch,
})

const entryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/entry/$slug',
  component: EntryPage,
})

const routeTree = rootRoute.addChildren([homeRoute, seriesRoute, moviesRoute, myListRoute, entryRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
