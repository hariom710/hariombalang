import { useEffect, useRef, useState } from 'react'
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

  // Cancel any pending timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [])

  // Schedule next comet appearance on mount
  useEffect(() => {
    scheduleNext()
  }, [])

  // Schedule next comet appearance
  const scheduleNext = () => {
    if (!COMET_CONFIG.enabled) return
    if (active) return // wait for current comet to finish

    setActive(true)

    // Calculate randomized parameters
    const delay =
      COMET_CONFIG.minInterval +
      Math.random() * (COMET_CONFIG.maxInterval - COMET_CONFIG.minInterval)
    const duration =
      COMET_CONFIG.minDuration +
      Math.random() * (COMET_CONFIG.maxDuration - COMET_CONFIG.minDuration)
    const tailLength =
      COMET_CONFIG.minTailLength +
      Math.random() * (COMET_CONFIG.maxTailLength - COMET_CONFIG.minTailLength)

    // Store parameters as CSS custom properties for the animation
    if (cometRef.current) {
      cometRef.current.style.setProperty('--comet-delay', `${delay}ms`)
      cometRef.current.style.setProperty('--comet-duration', `${duration}ms`)
      cometRef.current.style.setProperty('--comet-tail-length', `${tailLength}px`)
    }

    // Schedule the comet fade-in and flight, then cleanup
    timerRef.current = setTimeout(() => {
      setActive(true)

      // Schedule cleanup after animation completes
      const cleanupTimeout = setTimeout(() => {
        setActive(false)
        // Schedule next comet after a brief pause
        scheduleNext()
      }, duration + 300)

      // Clear the timeout if component unmounts before cleanup
      return () => {
        clearTimeout(cleanupTimeout)
      }
    }, 50) // small delay to ensure state update is processed
  }

  // Cancel pending timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [])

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