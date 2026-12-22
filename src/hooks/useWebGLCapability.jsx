import { useState, useEffect, useCallback, useRef } from 'react'

let cachedWebGLSupport = null

/**
 * Probes WebGL support once and releases the temporary probe context
 * immediately so repeated mounts do not leak GPU contexts.
 */
export const probeWebGLSupport = () => {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport
  }

  if (typeof document === 'undefined') {
    return false
  }

  let testCanvas = null
  let context = null

  try {
    testCanvas = document.createElement('canvas')
    context =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl')

    cachedWebGLSupport = Boolean(context)

    if (context && typeof context.getExtension === 'function') {
      const loseContextExt = context.getExtension('WEBGL_lose_context')
      if (loseContextExt && typeof loseContextExt.loseContext === 'function') {
        loseContextExt.loseContext()
      }
    }
  } catch {
    cachedWebGLSupport = false
  } finally {
    if (testCanvas && typeof testCanvas.remove === 'function') {
      testCanvas.remove()
    }
  }

  return cachedWebGLSupport
}

/**
 * Test-only helper to clear the cached WebGL capability probe result.
 */
export const resetWebGLCapabilityCache = () => {
  cachedWebGLSupport = null
}

const MAX_CONTEXT_RESTORATIONS = 2

/**
 * useWebGLCapability - Detects WebGL availability safely without leaking
 * probe contexts and handles bounded context-loss recovery on a Canvas.
 */
export const useWebGLCapability = () => {
  const [webglAvailable, setWebglAvailable] = useState(null)
  const [contextLost, setContextLost] = useState(false)
  const restorationAttemptsRef = useRef(0)

  useEffect(() => {
    setWebglAvailable(probeWebGLSupport())
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const handleWindowContextLost = (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault()
      }
      setContextLost(true)
    }

    const handleWindowContextRestored = () => {
      if (restorationAttemptsRef.current >= MAX_CONTEXT_RESTORATIONS) {
        return
      }
      restorationAttemptsRef.current += 1
      resetWebGLCapabilityCache()
      const supported = probeWebGLSupport()
      setWebglAvailable(supported)
      if (supported) {
        setContextLost(false)
      }
    }

    window.addEventListener('webglcontextlost', handleWindowContextLost)
    window.addEventListener('webglcontextrestored', handleWindowContextRestored)

    return () => {
      window.removeEventListener('webglcontextlost', handleWindowContextLost)
      window.removeEventListener('webglcontextrestored', handleWindowContextRestored)
    }
  }, [])

  const attachCanvasContextListeners = useCallback((gl) => {
    const domElement = gl?.domElement
    if (!domElement) return undefined

    // Avoid Three.js null.trim() crashes on lost contexts in production builds
    // when getShaderInfoLog/getProgramInfoLog returns null per WebGL spec.
    if (gl.debug && import.meta.env?.PROD) {
      gl.debug.checkShaderErrors = false
    }

    if (typeof gl.isContextLost === 'function' && gl.isContextLost()) {
      setContextLost(true)
    }

    const onContextLost = (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault()
      }
      if (gl.debug) {
        gl.debug.checkShaderErrors = false
      }
      setContextLost(true)
    }

    const onContextRestored = () => {
      if (restorationAttemptsRef.current >= MAX_CONTEXT_RESTORATIONS) {
        return
      }
      restorationAttemptsRef.current += 1
      setContextLost(false)
    }

    domElement.addEventListener('webglcontextlost', onContextLost, false)
    domElement.addEventListener('webglcontextrestored', onContextRestored, false)

    return () => {
      domElement.removeEventListener('webglcontextlost', onContextLost, false)
      domElement.removeEventListener('webglcontextrestored', onContextRestored, false)
    }
  }, [])

  const canRenderWebGL = webglAvailable === true && !contextLost
  const fallBackAvailable = webglAvailable === false || contextLost

  return {
    webglAvailable,
    contextLost,
    canRenderWebGL,
    fallBackAvailable,
    attachCanvasContextListeners,
  }
}

export default useWebGLCapability
