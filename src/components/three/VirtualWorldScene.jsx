import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ISLANDS } from '../../data/portfolioData';
import BlockyAvatar from './BlockyAvatar';
import FloatingIslands from './FloatingIslands';
import { FloatingParticles, VolumetricBeam } from './UniverseEffects';

/**
 * Computes ground elevation at (x, z) so the player avatar can walk smoothly
 * on the Central Nexus, across any of the 6 glowing energy bridges, and onto each island.
 */
function sampleSurfaceHeight(x, z) {
  const distFromCenter = Math.hypot(x, z);
  if (distFromCenter <= 7.2) return 0;

  let bestHeight = 0;
  let onWalkable = false;

  for (const island of ISLANDS) {
    const [ix, iy, iz] = island.position;
    const dx = x - ix;
    const dz = z - iz;
    const distIsland = Math.hypot(dx, dz);

    if (distIsland <= island.radius - 0.35) {
      return iy;
    }

    // Bridge projection from center [0,0,0] to [ix, iy, iz]
    const len = Math.hypot(ix, iz);
    const ux = ix / len;
    const uz = iz / len;
    const proj = x * ux + z * uz;
    const perp = Math.abs(-x * uz + z * ux);

    if (proj >= 6.0 && proj <= len - island.radius + 1.2 && perp <= 1.75) {
      const t = THREE.MathUtils.clamp((proj - 6.5) / (len - island.radius - 6.5), 0, 1);
      bestHeight = iy * t;
      onWalkable = true;
    }
  }

  return onWalkable ? bestHeight : null;
}

/**
 * Glowing energy bridge connecting the Central Nexus to an Island.
 */
function EnergyBridge({ island }) {
  const [ix, iy, iz] = island.position;
  const start = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const end = useMemo(() => new THREE.Vector3(ix, iy, iz), [ix, iy, iz]);

  const { midpoint, length, yaw, pitch } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(end, start);
    const fullLen = dir.length();
    const usableLen = fullLen - 6.4 - (island.radius - 0.8);
    const unit = dir.clone().normalize();
    const mid = unit
      .clone()
      .multiplyScalar(6.4 + usableLen / 2)
      .add(new THREE.Vector3(0, -0.18, 0));
    const horiz = Math.hypot(dir.x, dir.z);
    return {
      midpoint: [mid.x, mid.y, mid.z],
      length: usableLen,
      yaw: Math.atan2(dir.x, dir.z),
      pitch: -Math.atan2(dir.y, horiz),
    };
  }, [start, end, island.radius]);

  return (
    <group position={midpoint} rotation={[0, yaw, 0]}>
      <group rotation={[pitch, 0, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[2.6, 0.22, length]} />
          <meshStandardMaterial
            color="#0b1533"
            emissive={island.color}
            emissiveIntensity={0.35}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Bridge Neon Side Rails */}
        <mesh position={[-1.25, 0.16, 0]}>
          <boxGeometry args={[0.1, 0.12, length]} />
          <meshBasicMaterial color={island.color} />
        </mesh>
        <mesh position={[1.25, 0.16, 0]}>
          <boxGeometry args={[0.1, 0.12, length]} />
          <meshBasicMaterial color={island.color} />
        </mesh>
      </group>
    </group>
  );
}

export default function VirtualWorldScene({
  selectedIslandId,
  warpRequest,
  onSelectIsland,
  onSelectProject,
  touchMoveRef,
  reducedMotion = false,
}) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const avatarPosRef = useRef(new THREE.Vector3(0, 0, 2.5));
  const avatarYawRef = useRef(Math.PI);
  const avatarGroupRef = useRef();
  const keysRef = useRef({});
  const jumpVelRef = useRef(0);
  const jumpOffsetRef = useRef(0);
  const flyTargetRef = useRef(null);

  const [isMoving, setIsMoving] = useState(false);
  const [isJumping, setIsJumping] = useState(false);

  // Keyboard listeners for WASD / Arrow movement & Space jump
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const k = e.key.toLowerCase();
      keysRef.current[k] = true;
      if (k === ' ' && jumpOffsetRef.current <= 0.01) {
        jumpVelRef.current = 7.4;
        setIsJumping(true);
      }
    };
    const onKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Warp avatar & camera smoothly when an island or Nexus is requested from HUD / Tour / Click
  useEffect(() => {
    if (!warpRequest) return;
    if (warpRequest.id === 'nexus') {
      flyTargetRef.current = {
        avatarPos: new THREE.Vector3(0, 0, 2.2),
        camOffset: new THREE.Vector3(0, 7.5, 13.5),
      };
      return;
    }
    const island = ISLANDS.find((i) => i.id === warpRequest.id);
    if (!island) return;

    const [ix, iy, iz] = island.position;
    const dir = new THREE.Vector3(ix, 0, iz).normalize();
    // Place avatar on the front side of the island facing its centerpiece
    const standPos = new THREE.Vector3(ix - dir.x * 2.5, iy, iz - dir.z * 2.5);
    const camOffset = new THREE.Vector3(-dir.x * 11, 7.2, -dir.z * 11);

    flyTargetRef.current = {
      avatarPos: standPos,
      camOffset,
      lookYaw: Math.atan2(dir.x, dir.z),
    };
  }, [warpRequest]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const keys = keysRef.current;
    const touch = touchMoveRef?.current || { x: 0, y: 0, jump: false };

    if (touch.jump && jumpOffsetRef.current <= 0.01) {
      jumpVelRef.current = 7.4;
      setIsJumping(true);
      touch.jump = false;
    }

    // Input direction relative to camera forward
    let moveX = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
    let moveZ = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
    moveX += touch.x;
    moveZ += touch.y;

    const hasInput = Math.abs(moveX) > 0.05 || Math.abs(moveZ) > 0.05;

    if (hasInput) {
      // Cancel auto-fly if user starts walking manually
      flyTargetRef.current = null;

      const camForward = new THREE.Vector3();
      camera.getWorldDirection(camForward);
      camForward.y = 0;
      camForward.normalize();

      const camRight = new THREE.Vector3().crossVectors(camForward, new THREE.Vector3(0, 1, 0)).normalize();

      const worldDir = new THREE.Vector3()
        .addScaledVector(camRight, moveX)
        .addScaledVector(camForward, -moveZ);

      if (worldDir.lengthSq() > 0.001) {
        worldDir.normalize();
        const speed = 10.5;
        const candidateX = avatarPosRef.current.x + worldDir.x * speed * delta;
        const candidateZ = avatarPosRef.current.z + worldDir.z * speed * delta;

        const nextHeight = sampleSurfaceHeight(candidateX, candidateZ);
        if (nextHeight !== null) {
          avatarPosRef.current.x = candidateX;
          avatarPosRef.current.z = candidateZ;
          avatarPosRef.current.y = THREE.MathUtils.lerp(avatarPosRef.current.y, nextHeight, delta * 12);

          // Check proximity to an island to auto-highlight when walking onto it
          for (const island of ISLANDS) {
            const d = Math.hypot(
              candidateX - island.position[0],
              candidateZ - island.position[2]
            );
            if (d < 3.4 && selectedIslandId !== island.id) {
              onSelectIsland(island.id, { skipWarp: true });
              break;
            }
          }
        }

        const targetYaw = Math.atan2(worldDir.x, worldDir.z);
        // Smooth shortest-angle yaw interpolation
        let diff = targetYaw - avatarYawRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        avatarYawRef.current += diff * Math.min(1, delta * 12);
      }
    }

    if (hasInput !== isMoving) {
      setIsMoving(hasInput);
    }

    // Jump physics
    if (jumpOffsetRef.current > 0 || jumpVelRef.current > 0) {
      jumpOffsetRef.current += jumpVelRef.current * delta;
      jumpVelRef.current -= 20 * delta;
      if (jumpOffsetRef.current <= 0) {
        jumpOffsetRef.current = 0;
        jumpVelRef.current = 0;
        setIsJumping(false);
      }
    }

    // Smooth auto-warp flight
    if (flyTargetRef.current) {
      const { avatarPos, camOffset, lookYaw } = flyTargetRef.current;
      avatarPosRef.current.lerp(avatarPos, delta * 5.2);
      if (typeof lookYaw === 'number') {
        avatarYawRef.current = lookYaw;
      }
      const desiredCam = avatarPos.clone().add(camOffset);
      camera.position.lerp(desiredCam, delta * 4.2);

      if (avatarPosRef.current.distanceTo(avatarPos) < 0.15 && camera.position.distanceTo(desiredCam) < 0.45) {
        flyTargetRef.current = null;
      }
    }

    if (avatarGroupRef.current) {
      avatarGroupRef.current.position.set(
        avatarPosRef.current.x,
        avatarPosRef.current.y + jumpOffsetRef.current,
        avatarPosRef.current.z
      );
      avatarGroupRef.current.rotation.y = avatarYawRef.current;
    }

    if (controlsRef.current) {
      const targetLook = new THREE.Vector3(
        avatarPosRef.current.x,
        avatarPosRef.current.y + 1.6,
        avatarPosRef.current.z
      );
      controlsRef.current.target.lerp(targetLook, delta * 7);
      controlsRef.current.update();
    }
  });

  return (
    <>
      <color attach="background" args={['#030614']} />
      <fog attach="fog" args={['#030614', 28, 96]} />

      <ambientLight intensity={0.62} />
      <directionalLight position={[18, 28, 16]} intensity={1.35} color="#e0f2fe" castShadow />
      <pointLight position={[0, 8, 0]} intensity={3.5} distance={36} color="#00f0ff" />
      <pointLight position={[22, 10, -14]} intensity={2.4} distance={34} color="#a855f7" />
      <pointLight position={[-22, 10, 14]} intensity={2.4} distance={34} color="#3b82f6" />

      {!reducedMotion && (
        <Stars radius={90} depth={45} count={2200} factor={3.2} saturation={0.5} fade speed={0.8} />
      )}
      <FloatingParticles count={460} spread={92} height={30} reducedMotion={reducedMotion} />

      {/* Central Nexus Hub Platform */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, -0.35, 0]} receiveShadow>
          <cylinderGeometry args={[7.4, 6.4, 0.7, 8]} />
          <meshStandardMaterial
            color="#0b132b"
            emissive="#00f0ff"
            emissiveIntensity={0.2}
            metalness={0.68}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0, -1.3, 0]}>
          <boxGeometry args={[7.2, 1.3, 7.2]} />
          <meshStandardMaterial color="#060c1f" />
        </mesh>
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.6, 2.85, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
        <VolumetricBeam position={[0, 8, 0]} color="#00f0ff" height={16} opacity={0.05} />
        <Text position={[0, 4.4, -3.5]} fontSize={0.75} color="#00f0ff" anchorX="center">
          AIVERSE NEXUS
        </Text>
      </group>

      {/* 6 Energy Bridges */}
      {ISLANDS.map((island) => (
        <EnergyBridge key={island.id} island={island} />
      ))}

      {/* 6 Floating Islands */}
      <FloatingIslands
        selectedIslandId={selectedIslandId}
        onSelectIsland={(id) => onSelectIsland(id)}
        onSelectProject={onSelectProject}
        reducedMotion={reducedMotion}
      />

      {/* Player Blocky Avatar */}
      <group ref={avatarGroupRef} position={[0, 0, 2.5]}>
        <BlockyAvatar
          isMoving={isMoving}
          isJumping={isJumping}
          reducedMotion={reducedMotion}
        />
      </group>

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={6.5}
        maxDistance={46}
        maxPolarAngle={Math.PI / 2.08}
        minPolarAngle={0.25}
      />
    </>
  );
}

