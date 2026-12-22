import { Suspense, useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Preload } from '@react-three/drei'
import GraphicsErrorBoundary from '../errors/GraphicsErrorBoundary'
import CanvasErrorBridge from '../errors/CanvasErrorBridge'
import { StarsFallback } from '../errors/GraphicsFallbacks'
import useWebGLCapability from '../../hooks/useWebGLCapability'
import useReducedMotionPreference from '../../hooks/useReducedMotionPreference'
import useSceneActive from '../../hooks/useSceneActive'
import DemandFrameSync from './DemandFrameSync'
import { generateStarPositions } from '../../utils/starsGeometry'

const Stars = (props) => {
  const ref = useRef()
  const prefersReducedMotion = useReducedMotionPreference()

  // 4998 is divisible by 3 (1666 points × 3 coords), preventing WebGL
  // buffer misinterpretation that caused NaN bounding sphere.
  const sphere = useMemo(() => generateStarPositions(), [])

  useEffect(() => {
    const points = ref.current
    return () => {
      if (points?.geometry && typeof points.geometry.dispose === 'function') {
        points.geometry.dispose()
      }
      if (points?.material && typeof points.material.dispose === 'function') {
        points.material.dispose()
      }
    }
  }, [])

  useFrame((state, delta) => {
    if (prefersReducedMotion || !ref.current) return
    const dt = Math.min(delta, 0.05)
    ref.current.rotation.x -= dt / 10
    ref.current.rotation.y -= dt / 15
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#f271c8"
          size={0.002}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </Points>
    </group>
  )
}

const StarsCanvas = () => {
  const { canRenderWebGL, attachCanvasContextListeners } = useWebGLCapability()
  const prefersReducedMotion = useReducedMotionPreference()
  const [hasRenderError, setHasRenderError] = useState(false)
  const [sceneRef, isSceneActive] = useSceneActive({ rootMargin: '300px 0px' })
  const cleanupListenersRef = useRef(null)

  useEffect(() => {
    return () => {
      if (cleanupListenersRef.current) {
        cleanupListenersRef.current()
        cleanupListenersRef.current = null
      }
    }
  }, [])

  if (!canRenderWebGL || hasRenderError) {
    return <StarsFallback />
  }

  const frameloop = isSceneActive ? (prefersReducedMotion ? 'demand' : 'always') : 'never'

  return (
    <div ref={sceneRef} className="w-full h-full absolute inset-0 z-[0]" style={{ pointerEvents: 'none' }}>
      <GraphicsErrorBoundary fallbackId="stars" FallbackComponent={StarsFallback}>
        <Canvas
          frameloop={frameloop}
          camera={{ position: [0, 0, 1] }}
          gl={{
            alpha: true,
            powerPreference: 'low-power',
            antialias: false,
          }}
          dpr={[1, 1.5]}
          style={{ background: 'transparent' }}
          onCreated={({ gl }) => {
            if (cleanupListenersRef.current) {
              cleanupListenersRef.current()
            }
            cleanupListenersRef.current = attachCanvasContextListeners(gl)
          }}
        >
          <CanvasErrorBridge
            fallbackId="stars-scene"
            onError={() => setHasRenderError(true)}
          >
            <DemandFrameSync active={isSceneActive} />
            <Suspense fallback={null}>
              <Stars />
            </Suspense>
            <Preload all />
          </CanvasErrorBridge>
        </Canvas>
      </GraphicsErrorBoundary>
    </div>
  )
}

export default StarsCanvas
