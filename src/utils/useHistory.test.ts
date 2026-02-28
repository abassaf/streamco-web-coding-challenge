import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useHistory } from './useHistory'

const LS_KEY = 'demo-streaming-history'

beforeEach(() => localStorage.clear())
afterEach(() => localStorage.clear())

describe('useHistory', () => {
  it('starts with empty history', () => {
    const { result } = renderHook(() => useHistory())
    expect(result.current.history).toEqual([])
  })

  it('reads persisted history from localStorage', () => {
    localStorage.setItem(LS_KEY, JSON.stringify(['Show A', 'Show B']))
    const { result } = renderHook(() => useHistory())
    expect(result.current.history).toEqual(['Show A', 'Show B'])
  })

  it('addToHistory prepends new title', () => {
    const { result } = renderHook(() => useHistory())
    act(() => result.current.addToHistory('Show A'))
    expect(result.current.history[0]).toBe('Show A')
  })

  it('addToHistory moves existing title to front', () => {
    localStorage.setItem(LS_KEY, JSON.stringify(['Show A', 'Show B']))
    const { result } = renderHook(() => useHistory())
    act(() => result.current.addToHistory('Show B'))
    expect(result.current.history).toEqual(['Show B', 'Show A'])
  })

  it('addToHistory persists to localStorage', () => {
    const { result } = renderHook(() => useHistory())
    act(() => result.current.addToHistory('Show A'))
    const stored = JSON.parse(localStorage.getItem(LS_KEY) ?? '[]')
    expect(stored[0]).toBe('Show A')
  })

  it('caps history at 12 entries', () => {
    const initial = Array.from({ length: 12 }, (_, i) => `Show ${i}`)
    localStorage.setItem(LS_KEY, JSON.stringify(initial))
    const { result } = renderHook(() => useHistory())
    act(() => result.current.addToHistory('New Show'))
    expect(result.current.history).toHaveLength(12)
    expect(result.current.history[0]).toBe('New Show')
  })
})
