import { Suspense, useMemo, useEffect } from 'react'
import { Canvas, useThree } from "@react-three/fiber"
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion"
import { Decal,Float,OrbitControls,Preload,useTexture } from "@react-three/drei"
import { LinearFilter } from 'three'
import { useWebGLRecovery } from '../../utils/webglRecovery'
import { useNearViewport } from '../../utils/useNearViewport'
import CanvasLoader from './Loader'
import GraphicsErrorBoundary from './GraphicsErrorBoundary'



// demand frameloop has no scheduled frame to resume a preference change from.
const DemandLoopKick = () => {
  const active = !usePrefersReducedMotion()
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => { if (active) invalidate(2) }, [active, invalidate])
  return null
}

const Ball = (props) => {
  const reduceMotion = usePrefersReducedMotion();
  const [decal]=useTexture([props.imgUrl]);
  // Chrome cannot upload an SVG HTMLImageElement directly as a WebGL texture source.
  // Rasterize at the SVG's native dimensions in memory; original assets are untouched.
  // Single-level sampling also avoids fractional mip levels for non-power-of-two decals.
  useMemo(() => {
    if (!decal) return;
    decal.generateMipmaps = false;
    decal.minFilter = LinearFilter;
    const image = decal.image;
    if (image && typeof HTMLCanvasElement !== 'undefined' && !(image instanceof HTMLCanvasElement)) {
      const width = image.naturalWidth || image.width;
      const height = image.naturalHeight || image.height;
      if (width && height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (context) {
          context.drawImage(image, 0, 0);
          decal.image = canvas;
        }
      }
    }
    decal.needsUpdate = true;
  }, [decal]);
  return (
    
    <Float
      speed={reduceMotion ? 0 : 1.75}
      rotationIntensity={reduceMotion ? 0 : 1}
      floatIntensity={reduceMotion ? 0 : 2}
      autoInvalidate={!reduceMotion}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[0,0,0.05]}/>
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1,1]} />
        <meshStandardMaterial 
        color="#fff8eb"
        polygonOffset
        polygonOffsetFactor={-5}
        flatShading
        />
        <Decal
          position={[0,0,1]}
          rotation={[2*Math.PI,0,6.25]}
          flatShading 
          map={decal}


          />

      </mesh>
    </Float>
    
  )
  
}


const BallCanvas=({icon}) =>{
  const { onCreated } = useWebGLRecovery();
  // Canvas stays mounted from startup (preserves WebGL context count); the
  // texture/geometry/shader work starts when the technology section approaches.
  const [ref, ready] = useNearViewport({ hashId: 'tech', rootMargin: '700px' });
  return(
    <div ref={ref} className="w-full h-full">
      <GraphicsErrorBoundary>
      <Canvas
        frameloop="demand"

        gl={{ preserveDrawingBuffer: true }}
        onCreated={onCreated}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}/>

          {ready && <Ball imgUrl={icon}/>}
          {ready && <DemandLoopKick />}
        </Suspense>

        {ready && <Preload all />}
      </Canvas>
      </GraphicsErrorBoundary>
    </div>
  )

}
export default  BallCanvas