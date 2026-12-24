import {Suspense,useRef,useMemo} from 'react'
import { Canvas,useFrame } from '@react-three/fiber'
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion'
import {Points ,PointMaterial,Preload} from '@react-three/drei'
import { createStarPositions } from '../../utils/stars'
import { useWebGLRecovery } from '../../utils/webglRecovery'
import GraphicsErrorBoundary from './GraphicsErrorBoundary'



const Stars = (props) => {
  const ref=useRef();
  const reduceMotion = usePrefersReducedMotion();
  const sphere= useMemo(()=>createStarPositions(),[]);
  useFrame((state,delta)=>{
    if (reduceMotion || !ref.current) return;
    ref.current.rotation.x-=delta/10;
    ref.current.rotation.y -=delta/15;
  })






  return (
  <group rotation={[0,0,Math.PI/4]}>
    <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
     <PointMaterial 
       transparent
       color='#f271c8'
       size={0.002}
       depthWrite={false}
       sizeAttenuation={true}
     
     />
    </Points>

  </group>
    
  )
}

const StarsCanvas=()=>{
  const { onCreated } = useWebGLRecovery();
  return(
    <div  className='w-full h-full absolute inset-0 z-[0]' style={{pointerEvents:'none'}}>
      <GraphicsErrorBoundary>
      <Canvas
        camera={{position:[0,0,1]}}
        gl={{ 
          alpha: true,
          powerPreference: 'low-power',
          antialias: false,
        }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        onCreated={onCreated}
      >
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
        <Preload all />
      </Canvas>
      </GraphicsErrorBoundary>

    </div>
  )
  
}

export default StarsCanvas