import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, cleanup, act, waitFor } from '@testing-library/react'
import * as THREE from 'three'
import {
  useTextureWithFallback,
  createSolidFallbackTexture,
  isSvgUrl,
} from '../../src/hooks/useTextureWithFallback.js'
import {
  useWebGLCapability,
  probeWebGLSupport,
  resetWebGLCapabilityCache,
} from '../../src/hooks/useWebGLCapability.jsx'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  resetWebGLCapabilityCache()
})

describe('REL-03: Texture loading and fallback behavior', () => {
  const originalImage = globalThis.Image

  beforeEach(() => {
    globalThis.Image = originalImage
  })

  afterEach(() => {
    globalThis.Image = originalImage
  })

  it('identifies SVG URLs and creates valid THREE.DataTexture fallbacks without WebGPU globals', () => {
    expect(isSvgUrl('/assets/react.svg')).toBe(true)
    expect(isSvgUrl('data:image/svg+xml;utf8,<svg></svg>')).toBe(true)
    expect(isSvgUrl('/assets/mongodb.png')).toBe(false)

    const fallback = createSolidFallbackTexture()
    expect(fallback).toBeInstanceOf(THREE.DataTexture)
    expect(fallback.image.width).toBe(1)
    expect(fallback.image.height).toBe(1)
    fallback.dispose()
  })

  it('falls back to a valid THREE.DataTexture without crashing or retrying on SVG load failure', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    let imageInstances = 0

    class FailingImage {
      crossOrigin = ''
      onload: (() => void) | null = null
      onerror: (() => void) | null = null
      set src(_value: string) {
        imageInstances += 1
        queueMicrotask(() => {
          this.onerror?.()
        })
      }
    }

    globalThis.Image = FailingImage as unknown as typeof Image

    let latest: { texture: THREE.Texture | null; hasError: boolean } = {
      texture: null,
      hasError: false,
    }

    function Probe({ url }: { url: string }) {
      latest = useTextureWithFallback(url)
      return React.createElement('div', { 'data-error': String(latest.hasError) })
    }

    const { unmount } = render(React.createElement(Probe, { url: '/assets/broken.svg' }))

    await waitFor(() => {
      expect(latest.hasError).toBe(true)
      expect(latest.texture).toBeInstanceOf(THREE.DataTexture)
    })

    expect(imageInstances).toBe(1)
    expect(warnSpy).toHaveBeenCalledTimes(1)

    const disposeSpy = vi.spyOn(latest.texture!, 'dispose')
    unmount()
    expect(disposeSpy).toHaveBeenCalledTimes(1)
  })

  it('loads raster textures through THREE.TextureLoader and falls back cleanly on error', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const mockTexture = new THREE.DataTexture(new Uint8Array([10, 20, 30, 255]), 1, 1, THREE.RGBAFormat)

    const loadSpy = vi
      .spyOn(THREE.TextureLoader.prototype, 'load')
      .mockImplementation((_url, onLoad) => {
        queueMicrotask(() => onLoad?.(mockTexture))
        return mockTexture
      })

    let latest: { texture: THREE.Texture | null; hasError: boolean } = {
      texture: null,
      hasError: false,
    }

    function Probe({ url }: { url: string }) {
      latest = useTextureWithFallback(url)
      return null
    }

    const { unmount, rerender } = render(React.createElement(Probe, { url: '/assets/mongodb.png' }))

    await waitFor(() => {
      expect(latest.texture).toBe(mockTexture)
      expect(latest.hasError).toBe(false)
    })
    expect(loadSpy).toHaveBeenCalledTimes(1)

    loadSpy.mockImplementationOnce((_url, _onLoad, _onProgress, onError) => {
      queueMicrotask(() => onError?.(new Error('network error')))
      return new THREE.Texture()
    })

    rerender(React.createElement(Probe, { url: '/assets/missing.png' }))

    await waitFor(() => {
      expect(latest.hasError).toBe(true)
      expect(latest.texture).toBeInstanceOf(THREE.DataTexture)
    })
    expect(warnSpy).toHaveBeenCalledTimes(1)
    unmount()
  })
})

describe('WebGL capability detection and bounded context loss handling', () => {
  it('returns false safely when canvas.getContext returns null', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

    expect(probeWebGLSupport()).toBe(false)

    let state: ReturnType<typeof useWebGLCapability> | null = null
    function Probe() {
      state = useWebGLCapability()
      return null
    }

    render(React.createElement(Probe))

    expect(state?.canRenderWebGL).toBe(false)
    expect(state?.fallBackAvailable).toBe(true)
  })

  it('caches probe result across multiple mounts and releases temporary probe context', () => {
    const loseContextSpy = vi.fn()
    const fakeGl = {
      getExtension: vi.fn((name: string) =>
        name === 'WEBGL_lose_context' ? { loseContext: loseContextSpy } : null,
      ),
    }

    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(fakeGl as unknown as RenderingContext)

    let stateA: ReturnType<typeof useWebGLCapability> | null = null
    let stateB: ReturnType<typeof useWebGLCapability> | null = null

    function ProbeA() {
      stateA = useWebGLCapability()
      return null
    }
    function ProbeB() {
      stateB = useWebGLCapability()
      return null
    }

    render(React.createElement(React.Fragment, null, React.createElement(ProbeA), React.createElement(ProbeB)))

    expect(stateA?.canRenderWebGL).toBe(true)
    expect(stateB?.canRenderWebGL).toBe(true)
    expect(getContextSpy).toHaveBeenCalledTimes(1)
    expect(loseContextSpy).toHaveBeenCalledTimes(1)
  })

  it('switches to fallback on webglcontextlost and bounds restoration attempts', () => {
    const loseContextSpy = vi.fn()
    const fakeGl = {
      getExtension: vi.fn((name: string) =>
        name === 'WEBGL_lose_context' ? { loseContext: loseContextSpy } : null,
      ),
    }
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      fakeGl as unknown as RenderingContext,
    )

    const canvas = document.createElement('canvas')
    let state: ReturnType<typeof useWebGLCapability> | null = null

    function Probe() {
      state = useWebGLCapability()
      return null
    }

    render(React.createElement(Probe))
    expect(state?.canRenderWebGL).toBe(true)

    const detach = state!.attachCanvasContextListeners({ domElement: canvas })

    act(() => {
      const lostEvent = new Event('webglcontextlost', { cancelable: true })
      canvas.dispatchEvent(lostEvent)
      expect(lostEvent.defaultPrevented).toBe(true)
    })
    expect(state?.contextLost).toBe(true)
    expect(state?.canRenderWebGL).toBe(false)

    // Restorations 1 and 2 succeed; 3rd loss stays in fallback (bounded)
    for (let attempt = 0; attempt < 2; attempt += 1) {
      act(() => {
        canvas.dispatchEvent(new Event('webglcontextrestored'))
      })
      expect(state?.contextLost).toBe(false)

      act(() => {
        canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }))
      })
      expect(state?.contextLost).toBe(true)
    }

    act(() => {
      canvas.dispatchEvent(new Event('webglcontextrestored'))
    })
    expect(state?.contextLost).toBe(true)
    expect(state?.fallBackAvailable).toBe(true)

    detach?.()
  })
})
