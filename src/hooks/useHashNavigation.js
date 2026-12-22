import { useEffect } from 'react'

/**
 * Ensures direct hash URLs (/#about, /#work, /#contact, etc.), reloads, and
 * history navigation scroll cleanly to the matching element after layout settles.
 */
export const scrollToHashTarget = (hash) => {
  if (!hash || typeof document === 'undefined') return false
  const id = hash.replace(/^#/, '')
  if (!id) return false

  const target = document.getElementById(id)
  if (!target || typeof target.scrollIntoView !== 'function') return false

  try {
    target.scrollIntoView({ behavior: 'instant', block: 'start' })
  } catch {
    target.scrollIntoView()
  }
  return true
}

export const useHashNavigation = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    let rafId = null
    let timerId = null

    const alignToCurrentHash = () => {
      const { hash } = window.location
      if (!hash) return
      rafId = window.requestAnimationFrame(() => {
        if (!scrollToHashTarget(hash)) {
          timerId = window.setTimeout(() => scrollToHashTarget(hash), 80)
        }
      })
    }

    alignToCurrentHash()
    window.addEventListener('hashchange', alignToCurrentHash)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (timerId !== null) window.clearTimeout(timerId)
      window.removeEventListener('hashchange', alignToCurrentHash)
    }
  }, [])
}

export default useHashNavigation
