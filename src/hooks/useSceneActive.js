import { useState, useEffect, useCallback } from 'react'

/**
 * Tracks whether a 3D scene is actively visible to the user (both intersecting
 * the viewport and in a visible browser tab) so WebGL frameloops pause cleanly
 * offscreen or in background tabs while running at full speed when visible.
 *
 * Uses a callback ref so conditionally rendered Canvas containers are observed
 * immediately whenever they mount after async capability probes resolve.
 */
export const useSceneActive = ({ rootMargin = '250px 0px' } = {}) => {
  const [target, setTarget] = useState(null)
  const [inViewport, setInViewport] = useState(true)
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden',
  )

  const ref = useCallback((node) => {
    setTarget(node)
  }, [])

  useEffect(() => {
    if (!target) return undefined

    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      setInViewport(true)
      return undefined
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === target) {
            setInViewport(entry.isIntersecting)
          }
        }
      },
      { rootMargin },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [target, rootMargin])

  useEffect(() => {
    if (typeof document === 'undefined') return undefined

    const handleVisibilityChange = () => {
      setPageVisible(document.visibilityState !== 'hidden')
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  return [ref, inViewport && pageVisible]
}

export default useSceneActive
