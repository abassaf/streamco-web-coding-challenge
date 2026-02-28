import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { ContentControls } from './ContentControls'

const baseProps = {
  q: '',
  sort: 'az' as const,
  year: 'all' as const,
  resultCount: 10,
  onQChange: vi.fn(),
  onSortChange: vi.fn(),
  onYearChange: vi.fn(),
}

describe('ContentControls', () => {
  it('renders search input, sort select, year select', () => {
    render(<ContentControls {...baseProps} />)
    expect(screen.getByRole('searchbox', { name: /search titles/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /sort order/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /filter by year/i })).toBeInTheDocument()
  })

  it('shows result count', () => {
    render(<ContentControls {...baseProps} resultCount={7} />)
    expect(screen.getByText('7 titles')).toBeInTheDocument()
  })

  it('shows "1 title" singular', () => {
    render(<ContentControls {...baseProps} resultCount={1} />)
    expect(screen.getByText('1 title')).toBeInTheDocument()
  })

  it('does not render view toggle buttons when viewMode is not provided', () => {
    render(<ContentControls {...baseProps} />)
    expect(screen.queryByRole('button', { name: /grid view/i })).toBeNull()
    expect(screen.queryByRole('button', { name: /list view/i })).toBeNull()
  })

  it('renders view toggle buttons when viewMode is provided', () => {
    const onChange = vi.fn()
    render(<ContentControls {...baseProps} viewMode="grid" onViewModeChange={onChange} />)
    expect(screen.getByRole('button', { name: /grid view/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /list view/i })).toBeInTheDocument()
  })

  it('grid view button is pressed when viewMode is grid', () => {
    render(<ContentControls {...baseProps} viewMode="grid" onViewModeChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: /grid view/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /list view/i })).toHaveAttribute('aria-pressed', 'false')
  })

  it('list view button is pressed when viewMode is list', () => {
    render(<ContentControls {...baseProps} viewMode="list" onViewModeChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: /list view/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /grid view/i })).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onViewModeChange with correct mode when view buttons clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ContentControls {...baseProps} viewMode="grid" onViewModeChange={onChange} />)
    await user.click(screen.getByRole('button', { name: /list view/i }))
    expect(onChange).toHaveBeenCalledWith('list')
  })

  it('does not render surprise button when onSurprise is not provided', () => {
    render(<ContentControls {...baseProps} />)
    expect(screen.queryByRole('button', { name: /surprise me/i })).toBeNull()
  })

  it('renders surprise button when onSurprise is provided', () => {
    render(<ContentControls {...baseProps} onSurprise={vi.fn()} />)
    expect(screen.getByRole('button', { name: /surprise me/i })).toBeInTheDocument()
  })

  it('calls onSurprise when surprise button is clicked', async () => {
    const user = userEvent.setup()
    const onSurprise = vi.fn()
    render(<ContentControls {...baseProps} onSurprise={onSurprise} />)
    await user.click(screen.getByRole('button', { name: /surprise me/i }))
    expect(onSurprise).toHaveBeenCalledOnce()
  })
})
