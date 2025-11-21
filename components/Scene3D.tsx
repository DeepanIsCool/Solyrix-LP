import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Workaround for missing JSX definitions for Three.js elements in this environment
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

interface SceneProps {
  mousePosition: { x: number; y: number };
}

const AnimatedSphere: React.FC<{ mousePosition: { x: number; y: number } }> = ({ mousePosition }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Smooth rotation based on time
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    
    // Interactive tilt based on mouse
    const targetX = mousePosition.y * 0.5;
    const targetY = mousePosition.x * 0.5;
    
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.1;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.1;

    // Pulse effect on distort
    if (materialRef.current) {
      materialRef.current.distort = 0.4 + Math.sin(state.clock.getElapsedTime() * 2) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Sphere args={[1, 100, 100]} scale={2.2} ref={meshRef}>
        <MeshDistortMaterial
          ref={materialRef}
          color="#F59E0B" // Gold color
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          bumpScale={0.01}
        />
      </Sphere>
    </Float>
  );
};

const Scene3D: React.FC<SceneProps> = ({ mousePosition }) => {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <AmbientLight intensity={0.5} />
        <PointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <PointLight position={[-10, -10, -10]} intensity={0.5} color="#B45309" />
        
        <AnimatedSphere mousePosition={mousePosition} />
        
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

export default Scene3D;