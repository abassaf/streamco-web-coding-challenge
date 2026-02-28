import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import {
  createMemoryHistory,
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
} from '@tanstack/react-router'
import { Header } from './Header'
import { FavouritesProvider } from '../../utils/FavouritesContext'

async function renderWithRouter(ui: React.ReactNode) {
  const rootRoute = createRootRoute({ component: () => <>{ui}</> })
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/' })
  const routeTree = rootRoute.addChildren([indexRoute])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()
  return render(
    <FavouritesProvider>
      <RouterProvider router={router} />
    </FavouritesProvider>,
  )
}

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('renders the brand name', async () => {
    await renderWithRouter(<Header />)
    await waitFor(() => expect(screen.getByText('DEMO Streaming')).toBeInTheDocument())
  })

  it('renders the Log in link', async () => {
    await renderWithRouter(<Header />)
    await waitFor(() => expect(screen.getByText('Log in')).toBeInTheDocument())
  })

  it('renders the trial button', async () => {
    await renderWithRouter(<Header />)
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /start your free trial/i })).toBeInTheDocument(),
    )
  })

  it('shows no badge when no favourites', async () => {
    await renderWithRouter(<Header />)
    await waitFor(() => expect(screen.getByText('My List')).toBeInTheDocument())
    // Badge should not be present
    expect(screen.queryByText(/^\d+$/)).toBeNull()
  })

  it('shows badge count when favourites are present', async () => {
    localStorage.setItem('demo-streaming-favourites', JSON.stringify(['Show A', 'Show B']))
    await renderWithRouter(<Header />)
    await waitFor(() => expect(screen.getByText('2')).toBeInTheDocument())
  })

  it('renders theme toggle button', async () => {
    await renderWithRouter(<Header />)
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument(),
    )
  })

  it('theme toggle button changes theme on click', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<Header />)
    const toggleBtn = await screen.findByRole('button', { name: /switch to dark mode/i })
    await user.click(toggleBtn)
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument(),
    )
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})
