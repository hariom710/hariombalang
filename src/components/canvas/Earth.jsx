import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import { useWebGLRecovery } from "../../utils/webglRecovery";
import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive 
    object={earth.scene} 
    scale={2.5} 
    position-y={0} 
    rotation-y={0}
    
   
    />
  );
};

const EarthCanvas = () => {
  const reduceMotion = usePrefersReducedMotion();
  const { onCreated } = useWebGLRecovery();
  return (
    <Canvas
      shadows
      frameloop='always'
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
      onCreated={onCreated}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate={!reduceMotion}
          
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;