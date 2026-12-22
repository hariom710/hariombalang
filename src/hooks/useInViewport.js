import { useState, useEffect, useRef } from 'react'

/**
 * Tracks whether a DOM section has approached or entered the viewport using
 * IntersectionObserver so below-the-fold 3D graphics stay deferred until needed.
 */
export const useInViewport = ({ rootMargin = '350px 0px', triggerOnce = true } = {}) => {
  const ref = useRef(null)
  const [inViewport, setInViewport] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      setInViewport(true)
      return undefined
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInViewport(true)
            if (triggerOnce) {
              observer.disconnect()
            }
            break
          } else if (!triggerOnce) {
            setInViewport(false)
          }
        }
      },
      { rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, triggerOnce])

  return [ref, inViewport]
}

export default useInViewport
