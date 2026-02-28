import { useCallback, useState } from 'react'
import type { ViewMode } from './types'

const STORAGE_KEY = 'demo-streaming-view'

function loadViewMode(): ViewMode {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw === 'list' ? 'list' : 'grid'
}

export function useViewMode(): [ViewMode, (mode: ViewMode) => void] {
  const [viewMode, setViewMode] = useState<ViewMode>(loadViewMode)

  const setAndPersist = useCallback((mode: ViewMode) => {
    localStorage.setItem(STORAGE_KEY, mode)
    setViewMode(mode)
  }, [])

  return [viewMode, setAndPersist]
}
