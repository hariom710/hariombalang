import { useState, useEffect } from 'react'
import * as THREE from 'three'

export const createSolidFallbackTexture = () => {
  const data = new Uint8Array([255, 255, 255, 255])
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat)
  tex.needsUpdate = true
  return tex
}

export const isSvgUrl = (url) =>
  typeof url === 'string' &&
  (/\.svg(\?.*)?$/i.test(url) || url.startsWith('data:image/svg+xml'))

/**
 * useTextureWithFallback - Loads raster or SVG textures into valid Three.js
 * Texture instances with error containment, no infinite retries, and
 * cleanup of textures owned by this hook instance.
 */
export const useTextureWithFallback = (url) => {
  const [texture, setTexture] = useState(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!url) {
      return undefined
    }

    let cancelled = false
    let ownedTexture = null

    const applyFallback = (reason) => {
      if (cancelled) return
      const fallbackTex = createSolidFallbackTexture()
      ownedTexture = fallbackTex
      setTexture(fallbackTex)
      setHasError(true)
      console.warn(`Ball texture fallback [REL-03]: ${reason}`)
    }

    if (isSvgUrl(url)) {
      const img = new Image()
      img.crossOrigin = 'anonymous'

      img.onload = () => {
        if (cancelled) return
        try {
          const size = 256
          const canvas = document.createElement('canvas')
          canvas.width = size
          canvas.height = size
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            applyFallback(`2D canvas context unavailable for "${url}"`)
            return
          }

          ctx.clearRect(0, 0, size, size)
          const naturalW = img.naturalWidth || size
          const naturalH = img.naturalHeight || size
          const scale = Math.min((size * 0.8) / naturalW, (size * 0.8) / naturalH)
          const drawW = naturalW * scale
          const drawH = naturalH * scale
          const offsetX = (size - drawW) / 2
          const offsetY = (size - drawH) / 2
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH)

          const canvasTexture = new THREE.CanvasTexture(canvas)
          canvasTexture.colorSpace = THREE.SRGBColorSpace
          canvasTexture.needsUpdate = true
          ownedTexture = canvasTexture
          setTexture(canvasTexture)
          setHasError(false)
        } catch (err) {
          applyFallback(`SVG rasterization failed for "${url}": ${err?.message || err}`)
        }
      }

      img.onerror = () => {
        applyFallback(`Failed to load SVG texture "${url}"`)
      }

      img.src = url
    } else {
      const loader = new THREE.TextureLoader()
      loader.load(
        url,
        (loadedTex) => {
          if (cancelled) {
            loadedTex.dispose()
            return
          }
          loadedTex.colorSpace = THREE.SRGBColorSpace
          loadedTex.needsUpdate = true
          ownedTexture = loadedTex
          setTexture(loadedTex)
          setHasError(false)
        },
        undefined,
        () => {
          applyFallback(`Failed to load raster texture "${url}"`)
        },
      )
    }

    return () => {
      cancelled = true
      if (ownedTexture && typeof ownedTexture.dispose === 'function') {
        ownedTexture.dispose()
      }
    }
  }, [url])

  return { texture, hasError }
}

export default useTextureWithFallback
