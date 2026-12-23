import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, act } from '@testing-library/react'
import Comet from '../../src/components/canvas/Comet'

describe('Comet timer cleanup (Phase 13D)', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('cancels all scheduled timers on unmount', () => {
    const { unmount } = render(<Comet />)
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
    act(() => { vi.advanceTimersByTime(60000) })
    expect(vi.getTimerCount()).toBe(0)
  })

  it('does not reschedule chain timers after unmount during an in-flight callback', () => {
    const nativeSetTimeout = globalThis.setTimeout
    const scheduled = []
    const spy = vi.spyOn(globalThis, 'setTimeout').mockImplementation((fn, ms, ...rest) => {
      const id = nativeSetTimeout(fn, ms, ...rest)
      scheduled.push({ id, fn, ms })
      return id
    })
    const { unmount } = render(<Comet />)
    // Advance until the initial 8-15s interval completes and the 50ms fade-in timer is queued.
    for (let i = 0; i < 200 && !scheduled.some((s) => s.ms === 50); i++) {
      act(() => { vi.advanceTimersByTime(100) })
    }
    const outer = scheduled.find((s) => s.ms === 50)
    expect(outer).toBeTruthy()
    unmount()
    // Simulate the 50ms callback being dequeued just before cleanup ran.
    act(() => { outer.fn() })
    expect(vi.getTimerCount()).toBe(0)
    spy.mockRestore()
  })
})
