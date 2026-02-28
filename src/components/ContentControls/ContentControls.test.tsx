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

  // ── Filter chip tests ─────────────────────────────────────────────
  it('shows no chips when all filters are default', () => {
    render(<ContentControls {...baseProps} />)
    expect(screen.queryByRole('group', { name: /active filters/i })).toBeNull()
  })

  it('shows a chip when search query is active', () => {
    render(<ContentControls {...baseProps} q="breaking" />)
    expect(screen.getByRole('button', { name: /remove search filter/i })).toBeInTheDocument()
  })

  it('shows a chip when year filter is active', () => {
    render(<ContentControls {...baseProps} year="2020s" />)
    expect(screen.getByRole('button', { name: /remove year filter/i })).toBeInTheDocument()
  })

  it('shows a chip when sort is non-default', () => {
    render(<ContentControls {...baseProps} sort="newest" />)
    expect(screen.getByRole('button', { name: /remove sort filter/i })).toBeInTheDocument()
  })

  it('clicking search chip calls onQChange with empty string', async () => {
    const user = userEvent.setup()
    const onQChange = vi.fn()
    render(<ContentControls {...baseProps} q="breaking" onQChange={onQChange} />)
    await user.click(screen.getByRole('button', { name: /remove search filter/i }))
    expect(onQChange).toHaveBeenCalledWith('')
  })

  it('clicking year chip calls onYearChange with "all"', async () => {
    const user = userEvent.setup()
    const onYearChange = vi.fn()
    render(<ContentControls {...baseProps} year="2020s" onYearChange={onYearChange} />)
    await user.click(screen.getByRole('button', { name: /remove year filter/i }))
    expect(onYearChange).toHaveBeenCalledWith('all')
  })

  it('shows "Clear all" chip when 2+ filters are active', () => {
    render(<ContentControls {...baseProps} q="breaking" year="2020s" />)
    expect(screen.getByRole('button', { name: /clear all/i })).toBeInTheDocument()
  })

  it('does not show "Clear all" chip when only 1 filter is active', () => {
    render(<ContentControls {...baseProps} q="breaking" />)
    expect(screen.queryByRole('button', { name: /clear all/i })).toBeNull()
  })

  it('clicking "Clear all" chip resets all filters', async () => {
    const user = userEvent.setup()
    const onQChange = vi.fn()
    const onYearChange = vi.fn()
    const onSortChange = vi.fn()
    render(
      <ContentControls
        {...baseProps}
        q="breaking"
        year="2020s"
        onQChange={onQChange}
        onYearChange={onYearChange}
        onSortChange={onSortChange}
      />,
    )
    await user.click(screen.getByRole('button', { name: /clear all/i }))
    expect(onQChange).toHaveBeenCalledWith('')
    expect(onYearChange).toHaveBeenCalledWith('all')
    expect(onSortChange).toHaveBeenCalledWith('az')
  })
})
