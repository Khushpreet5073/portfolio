"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NetworkNodes({ count = 80 }) {
  const points = useRef<THREE.Points>(null!);
  const lines = useRef<THREE.LineSegments>(null!);
  const maxLines = count * count;

  const [positions, velocities, linePositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      vel.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.012,
      });
    }
    const linePos = new Float32Array(maxLines * 6);
    return [pos, vel, linePos];
  }, [count, maxLines]);

  useFrame(() => {
    if (!points.current || !lines.current) return;
    const posAttr = points.current.geometry.attributes.position;
    const posArray = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      posArray[i * 3] += velocities[i].x;
      posArray[i * 3 + 1] += velocities[i].y;
      posArray[i * 3 + 2] += velocities[i].z;
      
      if (Math.abs(posArray[i * 3]) > 10) velocities[i].x *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > 10) velocities[i].y *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > 5) velocities[i].z *= -1;
    }
    posAttr.needsUpdate = true;

    let lineIndex = 0;
    const lineAttr = lines.current.geometry.attributes.position;
    const lineArray = lineAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = posArray[i * 3] - posArray[j * 3];
        const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
        const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;
        
        if (distSq < 15) {
          lineArray[lineIndex++] = posArray[i * 3];
          lineArray[lineIndex++] = posArray[i * 3 + 1];
          lineArray[lineIndex++] = posArray[i * 3 + 2];
          lineArray[lineIndex++] = posArray[j * 3];
          lineArray[lineIndex++] = posArray[j * 3 + 1];
          lineArray[lineIndex++] = posArray[j * 3 + 2];
        }
      }
    }
    
    // Fill the rest with 0s to avoid drawing old lines
    for (let i = lineIndex; i < maxLines * 6; i++) {
      lineArray[i] = 0;
    }
    
    lineAttr.needsUpdate = true;
    lines.current.geometry.setDrawRange(0, lineIndex / 3);
  });

  return (
    <group>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#3b82f6" transparent opacity={0.6} sizeAttenuation />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#94a3b8" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

export function NetworkBackground() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none opacity-50 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen bg-gradient-to-b from-transparent to-background/80">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <NetworkNodes />
      </Canvas>
    </div>
  );
}
