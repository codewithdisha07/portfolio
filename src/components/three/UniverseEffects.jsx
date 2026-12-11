import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Lightweight, optimized ambient particle field.
 */
export function FloatingParticles({
  count = 420,
  spread = 80,
  height = 28,
  reducedMotion = false,
}) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#00f0ff'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#38bdf8'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.2) * height;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count, spread, height]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.6;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.22}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Swirling Neon Dimensional Portal used for Intro & Project Galaxy.
 */
export function GlowingPortal({
  position = [0, 2.2, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = '#00f0ff',
  secondaryColor = '#a855f7',
  onClick,
  onPointerOver,
  onPointerOut,
  reducedMotion = false,
}) {
  const outerRef = useRef();
  const innerRef = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) outerRef.current.rotation.z += delta * 0.9;
    if (innerRef.current) innerRef.current.rotation.z -= delta * 1.4;
    if (coreRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.05;
      coreRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {/* Outer Glowing Ring */}
      <mesh ref={outerRef}>
        <torusGeometry args={[2.1, 0.11, 14, 48]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.7}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      {/* Inner Counter-Rotating Ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[1.68, 0.07, 12, 42]} />
        <meshStandardMaterial
          color={secondaryColor}
          emissive={secondaryColor}
          emissiveIntensity={1.6}
        />
      </mesh>
      {/* Swirling Vortex Disc */}
      <mesh ref={coreRef}>
        <circleGeometry args={[1.6, 36]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Base Pedestal */}
      <mesh position={[0, -2.15, 0]}>
        <boxGeometry args={[3.4, 0.3, 1.4]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive={color}
          emissiveIntensity={0.35}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

/**
 * Translucent atmospheric volumetric light cone.
 */
export function VolumetricBeam({
  position = [0, 6, 0],
  color = '#00f0ff',
  topRadius = 0.6,
  bottomRadius = 4.2,
  height = 14,
  opacity = 0.09,
}) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={[topRadius, bottomRadius, height, 24, 1, true]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/**
 * Futuristic Cyber Grid & Radial Energy Rings
 */
export function DigitalGridFloor({ y = -0.02, size = 120, divisions = 48 }) {
  return (
    <group position={[0, y, 0]}>
      <gridHelper args={[size, divisions, '#00f0ff', '#172554']} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial color="#030714" roughness={0.9} metalness={0.2} />
      </mesh>
    </group>
  );
}

