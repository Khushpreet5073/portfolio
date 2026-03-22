"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function DnaHelix({ count = 100 }) {
  const points = useRef<THREE.Points>(null!);
  const lines = useRef<THREE.LineSegments>(null!);

  const [positions, linePositions] = useMemo(() => {
    const pos = new Float32Array(count * 6); // 2 points per pair
    const linePos = new Float32Array(count * 6);
    
    for (let i = 0; i < count; i++) {
      const t = i / count * Math.PI * 10; // Number of twists
      const radius = 2.5;
      const heightOffset = (i - count / 2) * 0.2;
      
      // Strand 1
      pos[i * 6] = Math.cos(t) * radius;
      pos[i * 6 + 1] = heightOffset;
      pos[i * 6 + 2] = Math.sin(t) * radius;

      // Strand 2
      pos[i * 6 + 3] = Math.cos(t + Math.PI) * radius;
      pos[i * 6 + 4] = heightOffset;
      pos[i * 6 + 5] = Math.sin(t + Math.PI) * radius;

      // Connecting rungs
      linePos[i * 6] = pos[i * 6];
      linePos[i * 6 + 1] = pos[i * 6 + 1];
      linePos[i * 6 + 2] = pos[i * 6 + 2];
      
      linePos[i * 6 + 3] = pos[i * 6 + 3];
      linePos[i * 6 + 4] = pos[i * 6 + 4];
      linePos[i * 6 + 5] = pos[i * 6 + 5];
    }
    
    return [pos, linePos];
  }, [count]);

  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Rotate the entire DNA structure
    groupRef.current.rotation.y += 0.005;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#0ea5e9" transparent opacity={0.8} sizeAttenuation />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
      </lineSegments>
    </group>
  );
}

export function DnaBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-grid opacity-80 pointer-events-none mix-blend-multiply dark:mix-blend-screen bg-gradient-to-b from-transparent to-background">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} frameloop="demand">
        <DnaHelix />
      </Canvas>
    </div>
  );
}
