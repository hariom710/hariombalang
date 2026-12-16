import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

// Framer Motion 10 reads the preference once at mount; this hook stays live so
// animations resume when the visitor changes the OS/browser setting.
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia(QUERY).matches
      : false
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(QUERY)
    const onChange = (event) => setReduce(event.matches)
    setReduce(mediaQuery.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return reduce
}
