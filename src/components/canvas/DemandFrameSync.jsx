import { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useThree } from '@react-three/fiber'

/**
 * Triggers a demand-mode frame whenever visibility/activity toggles on,
 * and optionally on scroll/resize while active (e.g. for scissor <View> ports).
 */
const DemandFrameSync = ({ active = true, syncScroll = false }) => {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    if (!active) return undefined
    invalidate()
    const rafId = window.requestAnimationFrame(() => invalidate())
    return () => window.cancelAnimationFrame(rafId)
  }, [active, invalidate])

  useEffect(() => {
    if (!active || !syncScroll || typeof window === 'undefined') {
      return undefined
    }

    let rafPending = false
    const scheduleInvalidate = () => {
      if (rafPending) return
      rafPending = true
      window.requestAnimationFrame(() => {
        rafPending = false
        invalidate()
      })
    }

    window.addEventListener('scroll', scheduleInvalidate, { passive: true })
    window.addEventListener('resize', scheduleInvalidate, { passive: true })
    return () => {
      window.removeEventListener('scroll', scheduleInvalidate)
      window.removeEventListener('resize', scheduleInvalidate)
    }
  }, [active, syncScroll, invalidate])

  return null
}

DemandFrameSync.propTypes = {
  active: PropTypes.bool,
  syncScroll: PropTypes.bool,
}

export default DemandFrameSync
