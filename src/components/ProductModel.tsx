import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshWobbleMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface ProductModelProps {
  shape: 'box' | 'sphere' | 'torus' | 'cylinder';
  color: string;
  isHovered?: boolean;
}

export const ProductModel: React.FC<ProductModelProps> = ({ shape, color, isHovered }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      
      if (isHovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const renderGeometry = () => {
    switch (shape) {
      case 'sphere':
        return <sphereGeometry args={[1, 64, 64]} />;
      case 'torus':
        return <torusGeometry args={[0.7, 0.3, 32, 100]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.7, 0.7, 1.5, 32]} />;
      case 'box':
      default:
        return <boxGeometry args={[1.2, 1.2, 1.2]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        {renderGeometry()}
        {shape === 'sphere' ? (
          <MeshDistortMaterial color={color} speed={2} distort={0.4} radius={1} />
        ) : (
          <MeshWobbleMaterial color={color} speed={2} factor={0.3} />
        )}
      </mesh>
    </Float>
  );
};
