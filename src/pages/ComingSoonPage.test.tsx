import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  createMemoryHistory,
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
} from '@tanstack/react-router'
import { ComingSoonPage } from './ComingSoonPage'

function renderAtFeature(feature: string) {
  const rootRoute = createRootRoute()
  const comingSoonRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/coming-soon/$feature',
    component: ComingSoonPage,
  })
  const routeTree = rootRoute.addChildren([comingSoonRoute])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [`/coming-soon/${feature}`] }),
  })
  return render(<RouterProvider router={router} />)
}

describe('ComingSoonPage', () => {
  it('displays the feature name from the URL param', async () => {
    renderAtFeature('login')
    expect(await screen.findByText('Login')).toBeInTheDocument()
    expect(screen.getByText('Coming soon!')).toBeInTheDocument()
  })

  it('formats multi-word slugs correctly', async () => {
    renderAtFeature('privacy-policy')
    expect(await screen.findByText('Privacy Policy')).toBeInTheDocument()
  })
})
