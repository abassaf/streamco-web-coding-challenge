import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useViewMode } from './useViewMode'

const KEY = 'demo-streaming-view'

beforeEach(() => localStorage.clear())
afterEach(() => localStorage.clear())

describe('useViewMode', () => {
  it('defaults to grid when no value in localStorage', () => {
    const { result } = renderHook(() => useViewMode())
    expect(result.current[0]).toBe('grid')
  })

  it('reads "list" from localStorage', () => {
    localStorage.setItem(KEY, 'list')
    const { result } = renderHook(() => useViewMode())
    expect(result.current[0]).toBe('list')
  })

  it('defaults to grid for unknown values in localStorage', () => {
    localStorage.setItem(KEY, 'unknown')
    const { result } = renderHook(() => useViewMode())
    expect(result.current[0]).toBe('grid')
  })

  it('setViewMode updates state', () => {
    const { result } = renderHook(() => useViewMode())
    act(() => result.current[1]('list'))
    expect(result.current[0]).toBe('list')
  })

  it('setViewMode persists to localStorage', () => {
    const { result } = renderHook(() => useViewMode())
    act(() => result.current[1]('list'))
    expect(localStorage.getItem(KEY)).toBe('list')
  })

  it('setViewMode back to grid updates localStorage', () => {
    localStorage.setItem(KEY, 'list')
    const { result } = renderHook(() => useViewMode())
    act(() => result.current[1]('grid'))
    expect(localStorage.getItem(KEY)).toBe('grid')
    expect(result.current[0]).toBe('grid')
  })
})
