import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useRatings } from './useRatings'

const LS_KEY = 'demo-streaming-ratings'

beforeEach(() => localStorage.clear())
afterEach(() => localStorage.clear())

describe('useRatings', () => {
  it('starts with empty ratings', () => {
    const { result } = renderHook(() => useRatings())
    expect(result.current.ratings).toEqual({})
  })

  it('reads persisted ratings from localStorage', () => {
    localStorage.setItem(LS_KEY, JSON.stringify({ 'Show A': 4 }))
    const { result } = renderHook(() => useRatings())
    expect(result.current.ratings['Show A']).toBe(4)
  })

  it('setRating updates state', () => {
    const { result } = renderHook(() => useRatings())
    act(() => result.current.setRating('Show A', 3))
    expect(result.current.ratings['Show A']).toBe(3)
  })

  it('setRating persists to localStorage', () => {
    const { result } = renderHook(() => useRatings())
    act(() => result.current.setRating('Show A', 5))
    const stored = JSON.parse(localStorage.getItem(LS_KEY) ?? '{}')
    expect(stored['Show A']).toBe(5)
  })

  it('getRating returns undefined for unrated titles', () => {
    const { result } = renderHook(() => useRatings())
    expect(result.current.getRating('Unknown')).toBeUndefined()
  })

  it('getRating returns rating for rated titles', () => {
    const { result } = renderHook(() => useRatings())
    act(() => result.current.setRating('Show A', 2))
    expect(result.current.getRating('Show A')).toBe(2)
  })

  it('setRating overwrites existing rating', () => {
    const { result } = renderHook(() => useRatings())
    act(() => result.current.setRating('Show A', 1))
    act(() => result.current.setRating('Show A', 5))
    expect(result.current.getRating('Show A')).toBe(5)
  })
})
