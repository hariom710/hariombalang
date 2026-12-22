import { Suspense, useEffect, useState, useRef } from 'react'
import PropTypes from 'prop-types'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Preload, useGLTF } from '@react-three/drei'
import CanvasLoader from '../Loader'
import GraphicsErrorBoundary from '../errors/GraphicsErrorBoundary'
import CanvasErrorBridge from '../errors/CanvasErrorBridge'
import { ComputersFallback } from '../errors/GraphicsFallbacks'
import useWebGLCapability from '../../hooks/useWebGLCapability'
import useSceneActive from '../../hooks/useSceneActive'
import DemandFrameSync from './DemandFrameSync'

const COMPUTERS_MODEL_URL = './desktop_pc/scene.glb'

const Computers = ({ isMobile }) => {
  const computer = useGLTF(COMPUTERS_MODEL_URL)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
  }, [computer, invalidate])

  return (
    <mesh>
      <hemisphereLight intensity={0.35} groundColor="#1a1a2e" />
      <ambientLight intensity={0.2} />
      <pointLight intensity={1.5} position={[0, -1, 0]} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1.5}
        castShadow
        shadow-mapSize={1024}
      />

      <primitive
        object={computer.scene}
        scale={isMobile ? 0.5 : 0.7}
        position={isMobile ? [0, -3, -2.2] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  )
}

Computers.propTypes = {
  isMobile: PropTypes.bool,
}

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [hasRenderError, setHasRenderError] = useState(false)
  const { canRenderWebGL, attachCanvasContextListeners } = useWebGLCapability()
  const [sceneRef, isSceneActive] = useSceneActive({ rootMargin: '250px 0px' })
  const cleanupListenersRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    setIsMobile(mediaQuery.matches)

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches)
    }

    mediaQuery.addEventListener('change', handleMediaQueryChange)
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (cleanupListenersRef.current) {
        cleanupListenersRef.current()
        cleanupListenersRef.current = null
      }
    }
  }, [])

  if (isMobile) return null

  if (!canRenderWebGL || hasRenderError) {
    return <ComputersFallback />
  }

  return (
    <div ref={sceneRef} className="w-full h-full">
      <GraphicsErrorBoundary fallbackId="computers" FallbackComponent={ComputersFallback}>
        <Canvas
          frameloop={isSceneActive ? 'demand' : 'never'}
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{
            preserveDrawingBuffer: true,
            powerPreference: 'low-power',
            antialias: false,
          }}
          onCreated={({ gl }) => {
            if (cleanupListenersRef.current) {
              cleanupListenersRef.current()
            }
            cleanupListenersRef.current = attachCanvasContextListeners(gl)
          }}
        >
          <CanvasErrorBridge
            fallbackId="computers-scene"
            onError={() => setHasRenderError(true)}
          >
            <DemandFrameSync active={isSceneActive} />
            <Suspense fallback={<CanvasLoader />}>
              <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
              />
              <Computers isMobile={isMobile} />
            </Suspense>

            <Preload all />
          </CanvasErrorBridge>
        </Canvas>
      </GraphicsErrorBoundary>
    </div>
  )
}

export default ComputersCanvas
