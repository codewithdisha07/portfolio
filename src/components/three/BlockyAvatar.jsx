import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Original Roblox-inspired stylized blocky 3D cyber-developer avatar.
 * Articulated head, visor, chest reactor core, arms, legs, boots, and shoulder companion drone.
 */
export default function BlockyAvatar({
  isMoving = false,
  isJumping = false,
  heroPose = false,
  accentColor = '#00f0ff',
  reducedMotion = false,
  ...groupProps
}) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const droneRef = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    const walkSpeed = isMoving ? 10 : 2.1;
    const limbAmp = isMoving ? 0.65 : 0.06;

    if (leftLegRef.current && rightLegRef.current) {
      if (isJumping) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -0.45, delta * 10);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0.35, delta * 10);
      } else {
        leftLegRef.current.rotation.x = Math.sin(t * walkSpeed) * limbAmp;
        rightLegRef.current.rotation.x = -Math.sin(t * walkSpeed) * limbAmp;
      }
    }

    if (leftArmRef.current && rightArmRef.current) {
      if (isJumping) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.9, delta * 10);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.9, delta * 10);
      } else if (heroPose) {
        leftArmRef.current.rotation.x = Math.sin(t * 1.8) * 0.08 - 0.1;
        rightArmRef.current.rotation.x = Math.cos(t * 1.8) * 0.08 - 0.15;
      } else {
        leftArmRef.current.rotation.x = -Math.sin(t * walkSpeed) * limbAmp * 0.85;
        rightArmRef.current.rotation.x = Math.sin(t * walkSpeed) * limbAmp * 0.85;
      }
    }

    if (bodyRef.current) {
      const bob = isMoving ? Math.abs(Math.sin(t * walkSpeed)) * 0.08 : Math.sin(t * 2.2) * 0.04;
      bodyRef.current.position.y = bob;
    }

    if (headRef.current) {
      headRef.current.rotation.y = heroPose ? Math.sin(t * 0.9) * 0.16 : Math.sin(t * 1.2) * 0.06;
    }

    if (droneRef.current) {
      droneRef.current.position.x = 0.92 + Math.cos(t * 1.8) * 0.08;
      droneRef.current.position.y = 1.95 + Math.sin(t * 2.6) * 0.14;
      droneRef.current.position.z = -0.18 + Math.sin(t * 1.8) * 0.08;
      droneRef.current.rotation.y = t * 1.4;
    }

    if (coreRef.current) {
      const pulse = 1.2 + Math.sin(t * 4) * 0.35;
      coreRef.current.emissiveIntensity = pulse;
    }
  });

  return (
    <group ref={rootRef} {...groupProps}>
      <group ref={bodyRef}>
        {/* Head */}
        <group ref={headRef} position={[0, 1.72, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.64, 0.58, 0.58]} />
            <meshStandardMaterial color="#18223d" roughness={0.35} metalness={0.55} />
          </mesh>
          {/* Neon Visor */}
          <mesh position={[0, 0.04, 0.295]}>
            <boxGeometry args={[0.52, 0.2, 0.03]} />
            <meshStandardMaterial
              color="#08142b"
              emissive={accentColor}
              emissiveIntensity={1.45}
              roughness={0.15}
              metalness={0.8}
            />
          </mesh>
          {/* Visor Eye Accents */}
          <mesh position={[-0.12, 0.04, 0.312]}>
            <boxGeometry args={[0.1, 0.06, 0.015]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.12, 0.04, 0.312]}>
            <boxGeometry args={[0.1, 0.06, 0.015]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          {/* Side Cyber Headset Nodes */}
          <mesh position={[-0.35, 0.02, 0]}>
            <boxGeometry args={[0.08, 0.24, 0.24]} />
            <meshStandardMaterial color="#334155" emissive="#a855f7" emissiveIntensity={0.9} />
          </mesh>
          <mesh position={[0.35, 0.02, 0]}>
            <boxGeometry args={[0.08, 0.24, 0.24]} />
            <meshStandardMaterial color="#334155" emissive="#a855f7" emissiveIntensity={0.9} />
          </mesh>
          {/* Top Crest */}
          <mesh position={[0, 0.32, -0.02]}>
            <boxGeometry args={[0.24, 0.08, 0.42]} />
            <meshStandardMaterial color="#0f172a" emissive={accentColor} emissiveIntensity={0.8} />
          </mesh>
        </group>

        {/* Torso */}
        <group position={[0, 1.05, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.74, 0.78, 0.42]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Chest Neon Frame */}
          <mesh position={[0, 0.08, 0.22]}>
            <boxGeometry args={[0.42, 0.34, 0.04]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
          </mesh>
          {/* Chest Reactor Core */}
          <mesh position={[0, 0.08, 0.245]}>
            <boxGeometry args={[0.22, 0.22, 0.03]} />
            <meshStandardMaterial
              ref={coreRef}
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.4}
            />
          </mesh>
          {/* Cyber Backpack / Jetpack Thruster */}
          <mesh position={[0, 0.04, -0.27]} castShadow>
            <boxGeometry args={[0.5, 0.56, 0.16]} />
            <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[-0.14, -0.14, -0.35]}>
            <boxGeometry args={[0.12, 0.18, 0.06]} />
            <meshBasicMaterial color="#a855f7" />
          </mesh>
          <mesh position={[0.14, -0.14, -0.35]}>
            <boxGeometry args={[0.12, 0.18, 0.06]} />
            <meshBasicMaterial color="#a855f7" />
          </mesh>
          {/* Shoulder Pads */}
          <mesh position={[-0.47, 0.3, 0]}>
            <boxGeometry args={[0.24, 0.18, 0.44]} />
            <meshStandardMaterial color="#0f172a" emissive="#3b82f6" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.47, 0.3, 0]}>
            <boxGeometry args={[0.24, 0.18, 0.44]} />
            <meshStandardMaterial color="#0f172a" emissive="#3b82f6" emissiveIntensity={0.45} />
          </mesh>
        </group>

        {/* Left Arm (pivots at shoulder) */}
        <group ref={leftArmRef} position={[-0.52, 1.32, 0]}>
          <mesh position={[0, -0.32, 0]} castShadow>
            <boxGeometry args={[0.24, 0.68, 0.26]} />
            <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.45} />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <boxGeometry args={[0.26, 0.16, 0.28]} />
            <meshStandardMaterial color="#0f172a" emissive={accentColor} emissiveIntensity={0.75} />
          </mesh>
        </group>

        {/* Right Arm (pivots at shoulder) */}
        <group ref={rightArmRef} position={[0.52, 1.32, 0]}>
          <mesh position={[0, -0.32, 0]} castShadow>
            <boxGeometry args={[0.24, 0.68, 0.26]} />
            <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.45} />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <boxGeometry args={[0.26, 0.16, 0.28]} />
            <meshStandardMaterial color="#0f172a" emissive={accentColor} emissiveIntensity={0.75} />
          </mesh>
        </group>

        {/* Left Leg (pivots at hip) */}
        <group ref={leftLegRef} position={[-0.2, 0.64, 0]}>
          <mesh position={[0, -0.32, 0]} castShadow>
            <boxGeometry args={[0.28, 0.62, 0.3]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.45} />
          </mesh>
          {/* Neon Boot */}
          <mesh position={[0, -0.56, 0.03]}>
            <boxGeometry args={[0.3, 0.16, 0.36]} />
            <meshStandardMaterial color="#1e293b" emissive={accentColor} emissiveIntensity={0.65} />
          </mesh>
        </group>

        {/* Right Leg (pivots at hip) */}
        <group ref={rightLegRef} position={[0.2, 0.64, 0]}>
          <mesh position={[0, -0.32, 0]} castShadow>
            <boxGeometry args={[0.28, 0.62, 0.3]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.45} />
          </mesh>
          {/* Neon Boot */}
          <mesh position={[0, -0.56, 0.03]}>
            <boxGeometry args={[0.3, 0.16, 0.36]} />
            <meshStandardMaterial color="#1e293b" emissive={accentColor} emissiveIntensity={0.65} />
          </mesh>
        </group>
      </group>

      {/* Floating Shoulder AI Companion Drone */}
      <group ref={droneRef} position={[0.92, 1.95, -0.18]}>
        <mesh>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#a855f7"
            emissiveIntensity={1.2}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0, 0.13]}>
          <boxGeometry args={[0.14, 0.08, 0.02]} />
          <meshBasicMaterial color={accentColor} />
        </mesh>
      </group>
    </group>
  );
}

