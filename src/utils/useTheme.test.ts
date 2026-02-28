import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'

const LS_KEY = 'demo-streaming-theme'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

afterEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

describe('useTheme', () => {
  it('defaults to light when no localStorage and prefers-color-scheme is light', () => {
    // jsdom doesn't match dark by default, so matchMedia returns false → light
    const { result } = renderHook(() => useTheme())
    expect(result.current[0]).toBe('light')
  })

  it('reads stored theme from localStorage', () => {
    localStorage.setItem(LS_KEY, 'dark')
    const { result } = renderHook(() => useTheme())
    expect(result.current[0]).toBe('dark')
  })

  it('sets data-theme attribute on documentElement', () => {
    localStorage.setItem(LS_KEY, 'dark')
    renderHook(() => useTheme())
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('toggleTheme flips from light to dark', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current[0]).toBe('light')
    act(() => result.current[1]())
    expect(result.current[0]).toBe('dark')
  })

  it('toggleTheme persists to localStorage', () => {
    const { result } = renderHook(() => useTheme())
    act(() => result.current[1]())
    expect(localStorage.getItem(LS_KEY)).toBe('dark')
  })

  it('toggleTheme flips from dark to light', () => {
    localStorage.setItem(LS_KEY, 'dark')
    const { result } = renderHook(() => useTheme())
    act(() => result.current[1]())
    expect(result.current[0]).toBe('light')
    expect(localStorage.getItem(LS_KEY)).toBe('light')
  })
})
