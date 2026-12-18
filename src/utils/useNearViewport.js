import { useEffect, useRef, useState } from 'react'

// Prepares offscreen graphics shortly before they become visible.
// The returned `ref` is attached to a DOM element; `ready` latches to true once
// the element is within `rootMargin` of the viewport OR a matching hash target
// is active. Once true it never reverts: an initialized scene is never unmounted
// merely because it later leaves the viewport.
//
// Defaults are advance preparation margins, not artificial time delays.
export function useNearViewport({ rootMargin = '700px', hashId } = {}) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (ready) return undefined
    const el = ref.current
    if (!el) return undefined

    const activate = () => setReady(true)

    // Direct navigation to this section must prepare it immediately.
    if (hashId && typeof window !== 'undefined') {
      const hash = window.location.hash.replace(/^#/, '')
      if (hash === hashId) {
        setReady(true)
        return undefined
      }
    }

    if (typeof IntersectionObserver === 'undefined') {
      // No observer support: prepare eagerly to preserve behavior.
      setReady(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activate()
            observer.disconnect()
            break
          }
        }
      },
      { rootMargin, threshold: 0 }
    )
    observer.observe(el)

    const onHashChange = () => {
      if (hashId && window.location.hash.replace(/^#/, '') === hashId) {
        activate()
      }
    }
    window.addEventListener('hashchange', onHashChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [ready, rootMargin, hashId])

  return [ref, ready]
}
