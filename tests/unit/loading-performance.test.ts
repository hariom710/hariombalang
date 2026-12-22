import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, act, cleanup } from '@testing-library/react'
import useInViewport from '../../src/hooks/useInViewport.js'

const DeferredProbe = ({ rootMargin }: { rootMargin?: string }) => {
  const [ref, visible] = useInViewport({ rootMargin })
  return React.createElement(
    'div',
    { ref, 'data-testid': 'probe', 'data-visible': String(visible) },
    visible ? 'mounted' : 'deferred',
  )
}

describe('Phase 06 useInViewport lazy-loading hook', () => {
  const originalIO = globalThis.IntersectionObserver

  afterEach(() => {
    cleanup()
    globalThis.IntersectionObserver = originalIO
    vi.restoreAllMocks()
  })

  it('defers rendering until IntersectionObserver reports intersection', () => {
    let observerCallback: ((entries: IntersectionObserverEntry[]) => void) | null = null
    const disconnectSpy = vi.fn()

    globalThis.IntersectionObserver = class {
      constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
        observerCallback = cb
      }
      observe() {}
      unobserve() {}
      disconnect() {
        disconnectSpy()
      }
    } as unknown as typeof IntersectionObserver

    const { getByTestId } = render(React.createElement(DeferredProbe))
    expect(getByTestId('probe').getAttribute('data-visible')).toBe('false')
    expect(getByTestId('probe').textContent).toBe('deferred')

    act(() => {
      observerCallback?.([{ isIntersecting: true } as IntersectionObserverEntry])
    })

    expect(getByTestId('probe').getAttribute('data-visible')).toBe('true')
    expect(getByTestId('probe').textContent).toBe('mounted')
    expect(disconnectSpy).toHaveBeenCalled()
  })

  it('falls back to visible immediately if IntersectionObserver is unavailable', () => {
    globalThis.IntersectionObserver = undefined as unknown as typeof IntersectionObserver
    const { getByTestId } = render(React.createElement(DeferredProbe))
    expect(getByTestId('probe').getAttribute('data-visible')).toBe('true')
  })
})
