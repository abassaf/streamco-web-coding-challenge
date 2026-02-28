import { render, screen, act, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { FavouritesProvider, useFavouritesContext } from './FavouritesContext'

beforeEach(() => localStorage.clear())
afterEach(() => localStorage.clear())

function TestConsumer({ title }: { title: string }) {
  const { isFavourite, toggleFavourite, favourites } = useFavouritesContext()
  return (
    <div>
      <span data-testid="count">{favourites.size}</span>
      <span data-testid="fav">{isFavourite(title) ? 'yes' : 'no'}</span>
      <button onClick={() => toggleFavourite(title)}>toggle</button>
    </div>
  )
}

describe('FavouritesContext', () => {
  it('throws when used outside FavouritesProvider', () => {
    // Suppress React error boundary output during this test
    const err = console.error
    console.error = () => {}
    expect(() => render(<TestConsumer title="Test" />)).toThrow(
      'useFavouritesContext must be used within FavouritesProvider',
    )
    console.error = err
  })

  it('starts with empty favourites', () => {
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
      </FavouritesProvider>,
    )
    expect(screen.getByTestId('count').textContent).toBe('0')
    expect(screen.getByTestId('fav').textContent).toBe('no')
  })

  it('loads favourites from localStorage', () => {
    localStorage.setItem('demo-streaming-favourites', JSON.stringify(['Show A']))
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
      </FavouritesProvider>,
    )
    expect(screen.getByTestId('count').textContent).toBe('1')
    expect(screen.getByTestId('fav').textContent).toBe('yes')
  })

  it('toggleFavourite adds and removes entries', async () => {
    const user = userEvent.setup()
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
      </FavouritesProvider>,
    )
    expect(screen.getByTestId('fav').textContent).toBe('no')
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByTestId('fav').textContent).toBe('yes')
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByTestId('fav').textContent).toBe('no')
  })

  it('persists favourites to localStorage on toggle', async () => {
    const user = userEvent.setup()
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
      </FavouritesProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    const stored = JSON.parse(localStorage.getItem('demo-streaming-favourites') ?? '[]') as string[]
    expect(stored).toContain('Show A')
  })

  it('two consumers share the same favourites state', async () => {
    const user = userEvent.setup()
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
        <TestConsumer title="Show A" />
      </FavouritesProvider>,
    )
    const counts = screen.getAllByTestId('count')
    const favs   = screen.getAllByTestId('fav')
    expect(counts[0].textContent).toBe('0')
    expect(counts[1].textContent).toBe('0')

    await user.click(screen.getAllByRole('button', { name: 'toggle' })[0])

    expect(counts[0].textContent).toBe('1')
    expect(counts[1].textContent).toBe('1')
    expect(favs[0].textContent).toBe('yes')
    expect(favs[1].textContent).toBe('yes')
  })

  it('creates a toast when toggling', async () => {
    const user = userEvent.setup()
    function ToastDisplay() {
      const { toasts } = useFavouritesContext()
      return <div data-testid="toasts">{toasts.map((t) => t.message).join(',')}</div>
    }
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
        <ToastDisplay />
      </FavouritesProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByTestId('toasts').textContent).toContain('Added to My List')
  })

  it('dismissToast removes the toast', async () => {
    const user = userEvent.setup()
    function ToastDisplay() {
      const { toasts, dismissToast } = useFavouritesContext()
      return (
        <div>
          {toasts.map((t) => (
            <div key={t.id}>
              <span>{t.message}</span>
              <button onClick={() => dismissToast(t.id)}>dismiss</button>
            </div>
          ))}
        </div>
      )
    }
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
        <ToastDisplay />
      </FavouritesProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByText('Added to My List')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'dismiss' }))
    expect(screen.queryByText('Added to My List')).toBeNull()
  })
})

describe('FavouritesContext auto-dismiss', () => {
  it('toast is dismissed after 3 seconds', () => {
    vi.useFakeTimers()

    function ToastDisplay() {
      const { toasts } = useFavouritesContext()
      return <div data-testid="toasts">{toasts.length}</div>
    }
    render(
      <FavouritesProvider>
        <TestConsumer title="Show A" />
        <ToastDisplay />
      </FavouritesProvider>,
    )

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    })
    expect(screen.getByTestId('toasts').textContent).toBe('1')

    act(() => { vi.advanceTimersByTime(3100) })
    expect(screen.getByTestId('toasts').textContent).toBe('0')

    vi.useRealTimers()
  })
})
