import { Suspense, useState, useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Preload, useGLTF } from '@react-three/drei'
import CanvasLoader from '../Loader'
import GraphicsErrorBoundary from '../errors/GraphicsErrorBoundary'
import CanvasErrorBridge from '../errors/CanvasErrorBridge'
import { EarthFallback } from '../errors/GraphicsFallbacks'
import useWebGLCapability from '../../hooks/useWebGLCapability'
import useReducedMotionPreference from '../../hooks/useReducedMotionPreference'
import useSceneActive from '../../hooks/useSceneActive'
import DemandFrameSync from './DemandFrameSync'

const EARTH_MODEL_URL = './planet/scene.glb'

const Earth = () => {
  const earth = useGLTF(EARTH_MODEL_URL)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
  }, [earth, invalidate])

  return (
    <primitive
      object={earth.scene}
      scale={2.5}
      position-y={0}
      rotation-y={0}
    />
  )
}

const EarthCanvas = () => {
  const { canRenderWebGL, attachCanvasContextListeners } = useWebGLCapability()
  const [hasRenderError, setHasRenderError] = useState(false)
  const prefersReducedMotion = useReducedMotionPreference()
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
    return <EarthFallback />
  }

  return (
    <div ref={sceneRef} className="w-full h-full">
      <GraphicsErrorBoundary fallbackId="earth" FallbackComponent={EarthFallback}>
        <Canvas
          shadows
          frameloop={isSceneActive ? 'demand' : 'never'}
          dpr={[1, 1.5]}
          gl={{
            preserveDrawingBuffer: true,
            powerPreference: 'low-power',
            antialias: false,
          }}
          camera={{
            fov: 45,
            near: 0.1,
            far: 200,
            position: [-4, 3, 6],
          }}
          onCreated={({ gl }) => {
            if (cleanupListenersRef.current) {
              cleanupListenersRef.current()
            }
            cleanupListenersRef.current = attachCanvasContextListeners(gl)
          }}
        >
          <CanvasErrorBridge
            fallbackId="earth-scene"
            onError={() => setHasRenderError(true)}
          >
            <DemandFrameSync active={isSceneActive} />
            <Suspense fallback={<CanvasLoader />}>
              <OrbitControls
                autoRotate={!prefersReducedMotion}
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
              />
              <Earth />

              <Preload all />
            </Suspense>
          </CanvasErrorBridge>
        </Canvas>
      </GraphicsErrorBoundary>
    </div>
  )
}

export default EarthCanvas
