import type { SortOption, YearRange, ViewMode } from '../../utils/types'
import styles from './ContentControls.module.css'

interface Props {
  q: string
  sort: SortOption
  year: YearRange
  resultCount: number
  onQChange: (q: string) => void
  onSortChange: (sort: SortOption) => void
  onYearChange: (year: YearRange) => void
  viewMode?: ViewMode
  onViewModeChange?: (mode: ViewMode) => void
  onSurprise?: () => void
}

const SORT_LABELS: Record<SortOption, string> = {
  az:          'A → Z',
  za:          'Z → A',
  newest:      'Newest',
  oldest:      'Oldest',
  'top-rated': 'Top Rated',
}

const YEAR_LABELS: Record<YearRange, string> = {
  'all':       'All years',
  '2020s':     '2020s',
  '2015-2019': '2015–2019',
  '2010-2014': '2010–2014',
}

export function ContentControls({
  q, sort, year, resultCount,
  onQChange, onSortChange, onYearChange,
  viewMode, onViewModeChange,
  onSurprise,
}: Props) {
  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon} aria-hidden="true">🔍</span>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Search titles…"
            value={q}
            onChange={(e) => onQChange(e.target.value)}
            aria-label="Search titles"
          />
        </div>

        <div className={styles.controls}>
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort order"
          >
            {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
              <option key={key} value={key}>{SORT_LABELS[key]}</option>
            ))}
          </select>

          <select
            className={styles.select}
            value={year}
            onChange={(e) => onYearChange(e.target.value as YearRange)}
            aria-label="Filter by year"
          >
            {(Object.keys(YEAR_LABELS) as YearRange[]).map((key) => (
              <option key={key} value={key}>{YEAR_LABELS[key]}</option>
            ))}
          </select>

          {viewMode !== undefined && onViewModeChange && (
            <div className={styles.viewToggle} role="group" aria-label="View mode">
              <button
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
                onClick={() => onViewModeChange('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                title="Grid view"
              >
                ⊞
              </button>
              <button
                className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`}
                onClick={() => onViewModeChange('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                title="List view"
              >
                ☰
              </button>
            </div>
          )}

          {onSurprise && (
            <button
              className={styles.surpriseBtn}
              onClick={onSurprise}
              aria-label="Surprise me — open a random title"
              title="Surprise me"
            >
              🎲
            </button>
          )}
        </div>

        <span className={styles.resultCount} aria-live="polite">
          {resultCount} {resultCount === 1 ? 'title' : 'titles'}
        </span>
      </div>

      {/* Active filter chips */}
      {(q !== '' || year !== 'all' || sort !== 'az') && (
        <div className={styles.chips} role="group" aria-label="Active filters">
          {q !== '' && (
            <button
              className={styles.chip}
              onClick={() => onQChange('')}
              aria-label={`Remove search filter: ${q}`}
            >
              "{q}" <span aria-hidden="true">×</span>
            </button>
          )}
          {year !== 'all' && (
            <button
              className={styles.chip}
              onClick={() => onYearChange('all')}
              aria-label={`Remove year filter: ${YEAR_LABELS[year]}`}
            >
              {YEAR_LABELS[year]} <span aria-hidden="true">×</span>
            </button>
          )}
          {sort !== 'az' && (
            <button
              className={styles.chip}
              onClick={() => onSortChange('az')}
              aria-label={`Remove sort filter: ${SORT_LABELS[sort]}`}
            >
              {SORT_LABELS[sort]} <span aria-hidden="true">×</span>
            </button>
          )}
          {[q !== '', year !== 'all', sort !== 'az'].filter(Boolean).length >= 2 && (
            <button
              className={`${styles.chip} ${styles.chipClear}`}
              onClick={() => {
                onQChange('')
                onYearChange('all')
                onSortChange('az')
              }}
              aria-label="Clear all filters"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  )
}
