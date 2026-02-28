import type { SortOption, YearRange } from '../../utils/types'
import styles from './ContentControls.module.css'

interface Props {
  q: string
  sort: SortOption
  year: YearRange
  resultCount: number
  onQChange: (q: string) => void
  onSortChange: (sort: SortOption) => void
  onYearChange: (year: YearRange) => void
}

const SORT_LABELS: Record<SortOption, string> = {
  az:     'A → Z',
  za:     'Z → A',
  newest: 'Newest',
  oldest: 'Oldest',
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
        </div>

        <span className={styles.resultCount} aria-live="polite">
          {resultCount} {resultCount === 1 ? 'title' : 'titles'}
        </span>
      </div>
    </div>
  )
}
