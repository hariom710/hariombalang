import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, cleanup, act } from '@testing-library/react'
import { useSceneActive } from '../../src/hooks/useSceneActive.js'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Phase 07: useSceneActive visibility & tab-pause hook', () => {
  it('pauses offscreen and on hidden browser tabs without dropping active rendering when visible', () => {
    const originalObserver = globalThis.IntersectionObserver
    const disconnectSpy = vi.fn()
    let ioCallback: IntersectionObserverCallback | null = null

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        ioCallback = cb
      }
      observe() {}
      unobserve() {}
      disconnect = disconnectSpy
      takeRecords() {
        return []
      }
    }

    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: MockIntersectionObserver,
    })

    let visibilityState = 'visible'
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => visibilityState,
    })

    let activeState = false
    function Probe() {
      const [ref, active] = useSceneActive()
      activeState = active
      return React.createElement('div', { ref })
    }

    const { container, unmount } = render(React.createElement(Probe))
    const target = container.firstChild as Element

    act(() => {
      ioCallback?.(
        [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })
    expect(activeState).toBe(true)

    act(() => {
      visibilityState = 'hidden'
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(activeState).toBe(false)

    act(() => {
      visibilityState = 'visible'
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(activeState).toBe(true)

    act(() => {
      ioCallback?.(
        [{ isIntersecting: false, target } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })
    expect(activeState).toBe(false)

    unmount()
    expect(disconnectSpy).toHaveBeenCalledTimes(1)
    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: originalObserver,
    })
  })
})

describe('Phase 07: Optimized binary GLB assets & attributions', () => {
  const publicDir = path.resolve(process.cwd(), 'public')

  it('ships valid compressed GLB files with attribution licenses under target budgets', () => {
    const desktopGlb = path.join(publicDir, 'desktop_pc', 'scene.glb')
    const desktopLicense = path.join(publicDir, 'desktop_pc', 'license.txt')
    const planetGlb = path.join(publicDir, 'planet', 'scene.glb')
    const planetLicense = path.join(publicDir, 'planet', 'license.txt')

    expect(fs.existsSync(desktopGlb)).toBe(true)
    expect(fs.existsSync(desktopLicense)).toBe(true)
    expect(fs.existsSync(planetGlb)).toBe(true)
    expect(fs.existsSync(planetLicense)).toBe(true)

    const desktopStat = fs.statSync(desktopGlb)
    const planetStat = fs.statSync(planetGlb)

    expect(desktopStat.size).toBeLessThan(4 * 1024 * 1024)
    expect(planetStat.size).toBeLessThan(1.2 * 1024 * 1024)

    expect(fs.readFileSync(desktopGlb).subarray(0, 4).toString('utf8')).toBe('glTF')
    expect(fs.readFileSync(planetGlb).subarray(0, 4).toString('utf8')).toBe('glTF')
  })
})
