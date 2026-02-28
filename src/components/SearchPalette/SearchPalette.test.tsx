import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import {
  createMemoryHistory,
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
} from '@tanstack/react-router'
import { SearchPalette } from './SearchPalette'
import type { Entry } from '../../utils/types'

const entries: Entry[] = [
  {
    title: 'Alpha Series',
    description: 'Alpha desc',
    programType: 'series',
    releaseYear: 2020,
    images: { 'Poster Art': { url: 'https://example.com/a.jpg', width: 200, height: 300 } },
  },
  {
    title: 'Beta Movie',
    description: 'Beta desc',
    programType: 'movie',
    releaseYear: 2021,
    images: { 'Poster Art': { url: 'https://example.com/b.jpg', width: 200, height: 300 } },
  },
]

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

describe('SearchPalette', () => {
  it('renders the search input', async () => {
    await renderWithRouter(<SearchPalette entries={entries} onClose={vi.fn()} />)
    await waitFor(() =>
      expect(screen.getByRole('searchbox', { name: /search all titles/i })).toBeInTheDocument(),
    )
  })

  it('shows hint text when query is empty', async () => {
    await renderWithRouter(<SearchPalette entries={entries} onClose={vi.fn()} />)
    await waitFor(() =>
      expect(screen.getByText(/start typing to search/i)).toBeInTheDocument(),
    )
  })

  it('shows filtered results when typing', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<SearchPalette entries={entries} onClose={vi.fn()} />)
    const input = await screen.findByRole('searchbox', { name: /search all titles/i })
    await user.type(input, 'alpha')
    await waitFor(() => expect(screen.getByText('Alpha Series')).toBeInTheDocument())
    expect(screen.queryByText('Beta Movie')).toBeNull()
  })

  it('shows no results message when query matches nothing', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<SearchPalette entries={entries} onClose={vi.fn()} />)
    const input = await screen.findByRole('searchbox', { name: /search all titles/i })
    await user.type(input, 'zzz')
    await waitFor(() => expect(screen.getByText(/no titles found/i)).toBeInTheDocument())
  })

  it('calls onClose when Escape is pressed', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    await renderWithRouter(<SearchPalette entries={entries} onClose={onClose} />)
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when backdrop is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    await renderWithRouter(<SearchPalette entries={entries} onClose={onClose} />)
    // Click the backdrop (presentation layer behind the palette)
    const backdrop = document.querySelector('[role="presentation"]')!
    await user.click(backdrop)
    expect(onClose).toHaveBeenCalled()
  })
})
