import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import {
  createMemoryHistory,
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
} from '@tanstack/react-router'
import { Header } from './Header'

async function renderWithRouter(ui: React.ReactNode) {
  const rootRoute = createRootRoute({ component: () => <>{ui}</> })
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/' })
  const routeTree = rootRoute.addChildren([indexRoute])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()
  return render(<RouterProvider router={router} />)
}

describe('Header', () => {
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
})
