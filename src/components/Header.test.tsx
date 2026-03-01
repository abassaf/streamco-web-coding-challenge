import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createMemoryHistory, createRouter, createRootRoute, createRoute, RouterProvider } from '@tanstack/react-router'
import { Header } from './Header'

function renderWithRouter(component: () => React.JSX.Element, path = '/') {
  const rootRoute = createRootRoute({ component })
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/' }),
    createRoute({ getParentRoute: () => rootRoute, path: '/series' }),
    createRoute({ getParentRoute: () => rootRoute, path: '/movies' }),
  ])
  const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: [path] }) })
  return render(<RouterProvider router={router} />)
}

describe('Header', () => {
  it('renders the logo text', async () => {
    renderWithRouter(Header)
    expect(await screen.findByText('DEMO Streaming')).toBeInTheDocument()
  })

  it('renders login and trial buttons', async () => {
    renderWithRouter(Header)
    expect(await screen.findByText('Log in')).toBeInTheDocument()
    expect(screen.getByText('Start your free trial')).toBeInTheDocument()
  })

  it('renders Series and Movies nav links', async () => {
    renderWithRouter(Header)
    const seriesLink = await screen.findByRole('link', { name: 'Series' })
    const moviesLink = screen.getByRole('link', { name: 'Movies' })
    expect(seriesLink).toHaveAttribute('href', '/series')
    expect(moviesLink).toHaveAttribute('href', '/movies')
  })

  it('marks the active nav link', async () => {
    renderWithRouter(Header, '/series')
    const seriesLink = await screen.findByRole('link', { name: 'Series' })
    expect(seriesLink).toHaveClass('header-nav-link--active')
  })
})
