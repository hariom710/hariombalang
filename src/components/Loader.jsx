import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();
  const gl = useThree((state) => state.gl);
  // Stable portal keeps drei's Html root from unmounting during React 19 commit.
  const portal = useMemo(() => ({ current: gl.domElement.parentNode }), [gl]);
  return (
    <Html
      as='div'
      center
      portal={portal}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <span className='canvas-loader'></span>
      <p
        style={{
          fontSize: 14,
          color: "#F1F1F1",
          fontWeight: 800,
          marginTop: 40,
        }}
      >
        {progress.toFixed(2)}%
      </p>
    </Html>
  );
};

export default CanvasLoader;