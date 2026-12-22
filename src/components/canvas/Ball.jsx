import { Suspense, useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { Canvas, useThree } from '@react-three/fiber'
import { Decal, Float, OrbitControls, PerspectiveCamera, Preload, View } from '@react-three/drei'
import CanvasLoader from '../Loader'
import GraphicsErrorBoundary from '../errors/GraphicsErrorBoundary'
import CanvasErrorBridge from '../errors/CanvasErrorBridge'
import { BallFallback } from '../errors/GraphicsFallbacks'
import useWebGLCapability from '../../hooks/useWebGLCapability'
import useTextureWithFallback from '../../hooks/useTextureWithFallback'
import useSceneActive from '../../hooks/useSceneActive'
import DemandFrameSync from './DemandFrameSync'

const EmptyFallback = () => null

const Ball = ({ imgUrl }) => {
  const { texture: decal } = useTextureWithFallback(imgUrl)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    if (!decal) return undefined
    invalidate()
    const rafId = window.requestAnimationFrame(() => invalidate())
    return () => window.cancelAnimationFrame(rafId)
  }, [decal, invalidate])

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        {decal && (
          <Decal
            position={[0, 0, 1]}
            rotation={[2 * Math.PI, 0, 6.25]}
            flatShading
            map={decal}
          />
        )}
      </mesh>
    </Float>
  )
}

Ball.propTypes = {
  imgUrl: PropTypes.string.isRequired,
}

/**
 * Shared single-WebGL-context grid renderer for technology balls using Drei <View>.
 * Reduces 13 separate WebGL contexts down to 1 context while keeping every ball's
 * 3D geometry, Float motion, decal texture, and independent OrbitControls drag interaction.
 */
export const TechBallsGrid = ({ items, isMobile, maxBallsMobile }) => {
  const { canRenderWebGL, attachCanvasContextListeners } = useWebGLCapability()
  const [hasRenderError, setHasRenderError] = useState(false)
  const [sceneRef, isSceneActive] = useSceneActive({ rootMargin: '250px 0px' })
  const containerRef = useRef(null)
  const cleanupListenersRef = useRef(null)

  const setMergedRef = (node) => {
    containerRef.current = node
    sceneRef(node)
  }

  useEffect(() => {
    return () => {
      if (cleanupListenersRef.current) {
        cleanupListenersRef.current()
        cleanupListenersRef.current = null
      }
    }
  }, [])

  const webglReady = canRenderWebGL && !hasRenderError

  return (
    <div ref={setMergedRef} className="relative flex flex-row flex-wrap justify-center gap-10">
      {items.map((technology, index) => (
        <div
          className="w-28 h-28 flex items-center justify-center"
          key={technology.name}
        >
          {isMobile && index >= maxBallsMobile ? (
            <img
              src={technology.icon}
              alt={technology.name}
              loading="lazy"
              className="w-20 h-20 object-contain"
            />
          ) : webglReady ? (
            <GraphicsErrorBoundary
              fallbackId={`tech-${technology.name}`}
              FallbackComponent={BallFallback}
              fallbackProps={{ icon: technology.icon, name: technology.name }}
            >
              <View
                data-testid="ball-view"
                aria-label={technology.name}
                className="w-28 h-28 cursor-grab active:cursor-grabbing touch-pan-y"
              >
                <PerspectiveCamera makeDefault fov={75} position={[0, 0, 5]} />
                <OrbitControls enableZoom={false} />
                <Suspense fallback={<CanvasLoader />}>
                  <Ball imgUrl={technology.icon} />
                </Suspense>
              </View>
            </GraphicsErrorBoundary>
          ) : (
            <BallFallback icon={technology.icon} name={technology.name} />
          )}
        </div>
      ))}

      {webglReady && (
        <GraphicsErrorBoundary fallbackId="tech-shared-canvas" FallbackComponent={EmptyFallback}>
          <Canvas
            frameloop={isSceneActive ? 'demand' : 'never'}
            eventSource={containerRef}
            dpr={[1, 1.5]}
            gl={{
              alpha: true,
              preserveDrawingBuffer: true,
              powerPreference: 'low-power',
              antialias: true,
            }}
            style={{
              position: 'fixed',
              inset: 0,
              width: '100vw',
              height: '100vh',
              pointerEvents: 'none',
              zIndex: 0,
              visibility: isSceneActive ? 'visible' : 'hidden',
            }}
            onCreated={({ gl }) => {
              if (cleanupListenersRef.current) {
                cleanupListenersRef.current()
              }
              cleanupListenersRef.current = attachCanvasContextListeners(gl)
            }}
          >
            <CanvasErrorBridge
              fallbackId="tech-shared-scene"
              onError={() => setHasRenderError(true)}
            >
              <DemandFrameSync active={isSceneActive} syncScroll />
              <View.Port />
              <Preload all />
            </CanvasErrorBridge>
          </Canvas>
        </GraphicsErrorBoundary>
      )}
    </div>
  )
}

TechBallsGrid.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    }),
  ).isRequired,
  isMobile: PropTypes.bool.isRequired,
  maxBallsMobile: PropTypes.number.isRequired,
}

const BallCanvas = ({ icon, name }) => {
  const { canRenderWebGL, attachCanvasContextListeners } = useWebGLCapability()
  const [hasRenderError, setHasRenderError] = useState(false)
  const [sceneRef, isSceneActive] = useSceneActive({ rootMargin: '250px 0px' })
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
    return <BallFallback icon={icon} name={name} />
  }

  return (
    <div ref={sceneRef} className="w-full h-full">
      <GraphicsErrorBoundary
        fallbackId={`ball-${name || 'icon'}`}
        FallbackComponent={BallFallback}
        fallbackProps={{ icon, name }}
      >
        <Canvas
          frameloop={isSceneActive ? 'demand' : 'never'}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: 'low-power',
            antialias: true,
          }}
          onCreated={({ gl }) => {
            if (cleanupListenersRef.current) {
              cleanupListenersRef.current()
            }
            cleanupListenersRef.current = attachCanvasContextListeners(gl)
          }}
        >
          <CanvasErrorBridge
            fallbackId={`ball-scene-${name || 'icon'}`}
            onError={() => setHasRenderError(true)}
          >
            <DemandFrameSync active={isSceneActive} />
            <Suspense fallback={<CanvasLoader />}>
              <OrbitControls enableZoom={false} />
              <Ball imgUrl={icon} />
            </Suspense>
            <Preload all />
          </CanvasErrorBridge>
        </Canvas>
      </GraphicsErrorBoundary>
    </div>
  )
}

BallCanvas.propTypes = {
  icon: PropTypes.string.isRequired,
  name: PropTypes.string,
}

export default BallCanvas
