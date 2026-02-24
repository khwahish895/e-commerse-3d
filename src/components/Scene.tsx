import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, PerspectiveCamera } from '@react-three/drei';
import { ProductModel } from './ProductModel';

interface SceneProps {
  shape: 'box' | 'sphere' | 'torus' | 'cylinder';
  color: string;
  isHovered?: boolean;
  autoRotate?: boolean;
}

export const Scene: React.FC<SceneProps> = ({ shape, color, isHovered, autoRotate = true }) => {
  return (
    <div className="w-full h-full min-h-[300px]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <ProductModel shape={shape} color={color} isHovered={isHovered} />
          <Environment preset="city" />
          <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
        </Suspense>

        <OrbitControls 
          enableZoom={false} 
          autoRotate={autoRotate} 
          autoRotateSpeed={4}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
};
