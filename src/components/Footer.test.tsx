import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createMemoryHistory, createRouter, createRootRoute, createRoute, RouterProvider } from '@tanstack/react-router'
import { Footer } from './Footer'

function renderWithRouter(component: () => React.JSX.Element) {
  const rootRoute = createRootRoute({ component })
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/' }),
  ])
  const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: ['/'] }) })
  return render(<RouterProvider router={router} />)
}

describe('Footer', () => {
  it('renders copyright text', async () => {
    renderWithRouter(Footer)
    expect(await screen.findByText(/Copyright © 2016 DEMO Streaming/)).toBeInTheDocument()
  })

  it('renders navigation links', async () => {
    renderWithRouter(Footer)
    expect(await screen.findByText('Privacy Policy')).toBeInTheDocument()
    expect(screen.getByText('Help')).toBeInTheDocument()
  })

  it('renders social links with aria labels', async () => {
    renderWithRouter(Footer)
    expect(await screen.findByLabelText('Facebook')).toBeInTheDocument()
    expect(screen.getByLabelText('X (formerly Twitter)')).toBeInTheDocument()
    expect(screen.getByLabelText('Instagram')).toBeInTheDocument()
  })

  it('links social icons to correct external pages', async () => {
    renderWithRouter(Footer)
    const fb = await screen.findByLabelText('Facebook')
    expect(fb).toHaveAttribute('href', 'https://www.facebook.com/StanAustralia/')
    expect(fb).toHaveAttribute('target', '_blank')
  })

  it('renders store badges as external links', async () => {
    renderWithRouter(Footer)
    const appStore = await screen.findByAltText('Download on the App Store')
    expect(appStore.closest('a')).toHaveAttribute('target', '_blank')
    expect(screen.getByAltText('Get it on Google Play').closest('a')).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=au.com.stan.and')
  })

  it('renders Home as a router link', async () => {
    renderWithRouter(Footer)
    const homeLink = await screen.findByText('Home')
    expect(homeLink.closest('a')).toHaveAttribute('href', '/')
  })
})
