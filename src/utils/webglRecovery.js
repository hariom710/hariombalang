import { useCallback, useEffect, useRef } from 'react'

// Owns context-loss listeners per canvas, prevents the browser default while a scene
// is mounted, and requests a render after a genuine restoration. Intentional unmounts
// remove listeners and never trigger recovery work.
export function useWebGLRecovery() {
  const listenersRef = useRef(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      const entry = listenersRef.current
      if (entry) {
        entry.canvas.removeEventListener('webglcontextlost', entry.onLost)
        entry.canvas.removeEventListener('webglcontextrestored', entry.onRestored)
        listenersRef.current = null
      }
    }
  }, [])

  const onCreated = useCallback(({ gl, invalidate }) => {
    const entry = listenersRef.current
    if (entry) {
      entry.canvas.removeEventListener('webglcontextlost', entry.onLost)
      entry.canvas.removeEventListener('webglcontextrestored', entry.onRestored)
    }
    const canvas = gl.domElement
    const onLost = (event) => {
      event.preventDefault()
    }
    const onRestored = () => {
      if (!mountedRef.current) return
      canvas.dataset.webglRecovered = '1'
      requestAnimationFrame(() => {
        if (mountedRef.current && typeof invalidate === 'function') invalidate(2)
      })
    }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    listenersRef.current = { canvas, onLost, onRestored }
  }, [])

  return { onCreated }
}
