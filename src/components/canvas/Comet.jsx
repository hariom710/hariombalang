import { useCallback, useEffect, useRef, useState } from 'react'
import './Comet.css'

const COMET_CONFIG = {
  enabled: true,
  minInterval: 8000,
  maxInterval: 15000,
  minDuration: 1500,
  maxDuration: 2500,
  minTailLength: 220,
  maxTailLength: 400,
  headSize: 2.5,
  maxActive: 1,
}

const Comet = () => {
  const [active, setActive] = useState(false)
  const cometRef = useRef(null)
  const timerRef = useRef(null)
  const cleanupTimerRef = useRef(null)
  const activeRef = useRef(false)
  const aliveRef = useRef(true)

  // Stable scheduler. The guard uses a ref instead of render state so the
  // callback identity never changes: one scheduling chain per mount, and no
  // timer restart on re-render. Randomized parameters, CSS variables, flight
  // duration and visibility behavior are unchanged.
  const scheduleNext = useCallback(() => {
    if (!aliveRef.current || !COMET_CONFIG.enabled) return
    if (activeRef.current) return // wait for the current comet to finish
    activeRef.current = true

    const delay =
      COMET_CONFIG.minInterval +
      Math.random() * (COMET_CONFIG.maxInterval - COMET_CONFIG.minInterval)
    const duration =
      COMET_CONFIG.minDuration +
      Math.random() * (COMET_CONFIG.maxDuration - COMET_CONFIG.minDuration)
    const tailLength =
      COMET_CONFIG.minTailLength +
      Math.random() * (COMET_CONFIG.maxTailLength - COMET_CONFIG.minTailLength)

    if (cometRef.current) {
      cometRef.current.style.setProperty('--comet-delay', `${delay}ms`)
      cometRef.current.style.setProperty('--comet-duration', `${duration}ms`)
      cometRef.current.style.setProperty('--comet-tail-length', `${tailLength}px`)
    }

    setActive(true)

    // Schedule the fade-in/flight, then clean up and schedule the next comet.
    timerRef.current = setTimeout(() => {
      if (!activeRef.current) return // unmounted while the 50ms timer was in flight
      setActive(true)
      cleanupTimerRef.current = setTimeout(() => {
        activeRef.current = false
        setActive(false)
        scheduleNext()
      }, duration + 300)
    }, 50) // small delay to ensure the state update is processed
  }, [])

  useEffect(() => {
    scheduleNext()
    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(cleanupTimerRef.current)
      timerRef.current = null
      cleanupTimerRef.current = null
      // Reset the guards so a StrictMode remount schedules exactly one chain.
      activeRef.current = false
      aliveRef.current = true
    }
  }, [scheduleNext])

  return (
    <div
      className="comet-layer"
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        overflow: 'hidden',
        opacity: active ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}
    >
      <div
        ref={cometRef}
        className="comet-element"
      >
        <div className="comet-tail" />
        <div className="comet-head" />
      </div>
    </div>
  )
}

export default Comet
