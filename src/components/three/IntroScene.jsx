import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import BlockyAvatar from './BlockyAvatar';
import {
  DigitalGridFloor,
  FloatingParticles,
  GlowingPortal,
  VolumetricBeam,
} from './UniverseEffects';

const BLOCK_GRID_COORDS = (() => {
  const coords = [];
  for (let x = -4; x <= 4; x++) {
    for (let z = -6; z <= 3; z++) {
      coords.push({
        x: x * 1.45,
        z: z * 1.45,
        dist: Math.hypot(x, z),
        seed: (Math.abs(x * 7 + z * 13) % 10) * 0.1,
      });
    }
  }
  return coords;
})();

const SKYLINE_BUILDINGS = [
  { x: -6.8, z: -2, h: 7.5, w: 1.8, color: '#00f0ff' },
  { x: 6.8, z: -2, h: 8.2, w: 1.9, color: '#a855f7' },
  { x: -7.5, z: -6.5, h: 10.5, w: 2.2, color: '#3b82f6' },
  { x: 7.5, z: -6.5, h: 9.8, w: 2.1, color: '#00f0ff' },
  { x: -6.4, z: -11, h: 12.2, w: 2.0, color: '#a855f7' },
  { x: 6.4, z: -11, h: 11.4, w: 2.0, color: '#38bdf8' },
];

/**
 * Renders both the Introduction Hero 3D Scene and the 5-phase
 * Roblox-AI-video-inspired Cinematic Intro Sequence when Enter Universe is triggered.
 */
export default function IntroScene({
  isCinematic = false,
  cinematicElapsed = 0,
  onCinematicComplete,
  reducedMotion = false,
}) {
  const { camera, pointer } = useThree();
  const avatarGroupRef = useRef();
  const blocksGroupRef = useRef();
  const buildingsGroupRef = useRef();
  const portalGroupRef = useRef();
  const finishedRef = useRef(false);

  const floatingCubes = useMemo(
    () => [
      { pos: [-4.2, 3.2, -2.5], size: 0.55, color: '#00f0ff' },
      { pos: [4.6, 4.0, -3.2], size: 0.72, color: '#a855f7' },
      { pos: [-5.5, 5.1, -6.0], size: 0.65, color: '#3b82f6' },
      { pos: [5.4, 2.7, -5.0], size: 0.48, color: '#00f0ff' },
      { pos: [0.2, 5.4, -7.2], size: 0.6, color: '#ec4899' },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (!isCinematic) {
      // Hero idle camera with gentle mouse parallax (offset right so left overlay card stays readable)
      const targetX = 1.9 + (reducedMotion ? 0 : pointer.x * 0.75);
      const targetY = 2.4 + (reducedMotion ? 0 : pointer.y * 0.35);
      const targetZ = 7.2;

      camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), delta * 3);
      camera.lookAt(1.3, 1.45, 0);

      if (avatarGroupRef.current && !reducedMotion) {
        avatarGroupRef.current.position.set(1.6, 0.28 + Math.sin(t * 1.8) * 0.06, 0);
        avatarGroupRef.current.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.14;
      }
      return;
    }

    // CINEMATIC SEQUENCE (0s -> 10.2s)
    const p = cinematicElapsed;

    // 1. Avatar enters & walks down the digital avenue toward portal at z = -12
    if (avatarGroupRef.current) {
      const strideZ = THREE.MathUtils.clamp(2.5 - p * 1.45, -12.2, 2.5);
      const leapY = p > 8.1 ? Math.sin(((p - 8.1) / 1.5) * Math.PI) * 2.1 : 0.25;
      avatarGroupRef.current.position.set(0, Math.max(0.25, leapY), strideZ);
      avatarGroupRef.current.rotation.y = Math.PI; // Facing away toward portal at -Z
      const scaleFade = p > 9.0 ? Math.max(0.05, 1 - (p - 9.0) * 1.2) : 1;
      avatarGroupRef.current.scale.setScalar(scaleFade);
    }

    // 2. Ground blocks rise in wave during 2.0s - 5.2s
    if (blocksGroupRef.current) {
      const waveProgress = THREE.MathUtils.clamp((p - 1.8) / 2.6, 0, 1);
      blocksGroupRef.current.children.forEach((mesh, idx) => {
        const meta = BLOCK_GRID_COORDS[idx];
        const lift =
          waveProgress *
          (0.45 + Math.sin(t * 3 + meta.dist * 0.8 + meta.seed * 6) * 0.35);
        mesh.position.y = -0.45 + lift;
      });
    }

    // 3. Futuristic buildings emerge upward during 4.2s - 7.2s
    if (buildingsGroupRef.current) {
      const buildProgress = THREE.MathUtils.clamp((p - 3.8) / 2.6, 0.01, 1);
      const eased = 1 - Math.pow(1 - buildProgress, 3);
      buildingsGroupRef.current.children.forEach((mesh, idx) => {
        const b = SKYLINE_BUILDINGS[idx];
        mesh.scale.y = eased;
        mesh.position.y = (b.h * eased) / 2 - 0.1;
      });
    }

    // 4. Glowing Portal opens ahead at z = -12.4 during 6.4s - 9.8s
    if (portalGroupRef.current) {
      const portalProgress = THREE.MathUtils.clamp((p - 6.0) / 1.6, 0.001, 1.15);
      portalGroupRef.current.scale.setScalar(portalProgress);
    }

    // 5. Camera follows avatar dynamically and dives into portal
    const avatarZ = avatarGroupRef.current ? avatarGroupRef.current.position.z : 0;
    const camAngle = THREE.MathUtils.clamp(p / 3.5, 0, 1);
    const camX = Math.sin(p * 0.55) * (1.8 * (1 - camAngle * 0.5));
    const camY = 2.4 + Math.sin(p * 0.7) * 0.5 + (p > 8.0 ? (p - 8.0) * 0.4 : 0);
    const camZ = avatarZ + 5.2 - (p > 8.6 ? (p - 8.6) * 2.4 : 0);

    camera.position.lerp(new THREE.Vector3(camX, camY, camZ), delta * 4.5);
    camera.lookAt(0, 1.8, avatarZ - 4.5);

    if (p >= 10.2 && !finishedRef.current) {
      finishedRef.current = true;
      onCinematicComplete?.();
    }
  });

  return (
    <>
      <color attach="background" args={['#030614']} />
      <fog attach="fog" args={['#030614', 14, 52]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 12, 8]} intensity={1.3} color="#dbeafe" castShadow />
      <pointLight position={[2, 4, 2]} intensity={3.2} distance={18} color="#00f0ff" />
      <pointLight position={[-4, 5, -6]} intensity={3.0} distance={22} color="#a855f7" />

      <DigitalGridFloor y={0} size={110} divisions={52} />
      <FloatingParticles count={380} spread={55} height={22} reducedMotion={reducedMotion} />

      {/* Pedestal in Hero Mode */}
      {!isCinematic && (
        <group position={[1.6, 0.14, 0]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[1.6, 1.9, 0.28, 8]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#00f0ff"
              emissiveIntensity={0.35}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
          <VolumetricBeam position={[0, 6.2, 0]} color="#00f0ff" height={12} opacity={0.07} />
        </group>
      )}

      {/* Blocky 3D Avatar */}
      <group ref={avatarGroupRef} position={[1.6, 0.28, 0]}>
        <BlockyAvatar
          isMoving={isCinematic && cinematicElapsed < 9.5}
          isJumping={isCinematic && cinematicElapsed > 8.1}
          heroPose={!isCinematic}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Ambient Floating Neon Cubes in Hero Mode */}
      {!isCinematic &&
        floatingCubes.map((cube, idx) => (
          <mesh key={idx} position={cube.pos} rotation={[idx * 0.4, idx * 0.7, 0]}>
            <boxGeometry args={[cube.size, cube.size, cube.size]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={cube.color}
              emissiveIntensity={1.1}
              roughness={0.2}
              metalness={0.7}
            />
          </mesh>
        ))}

      {/* Cinematic Rising Ground Digital Blocks */}
      {isCinematic && (
        <group ref={blocksGroupRef}>
          {BLOCK_GRID_COORDS.map((c, idx) => (
            <mesh key={idx} position={[c.x, -0.45, c.z]}>
              <boxGeometry args={[1.25, 0.55, 1.25]} />
              <meshStandardMaterial
                color="#0c1530"
                emissive={idx % 3 === 0 ? '#00f0ff' : idx % 3 === 1 ? '#a855f7' : '#3b82f6'}
                emissiveIntensity={0.55}
                metalness={0.65}
                roughness={0.3}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Cinematic Emerging Futuristic Skyline */}
      {isCinematic && (
        <group ref={buildingsGroupRef}>
          {SKYLINE_BUILDINGS.map((b, idx) => (
            <mesh key={idx} position={[b.x, 0, b.z]} scale={[1, 0.01, 1]}>
              <boxGeometry args={[b.w, b.h, b.w]} />
              <meshStandardMaterial
                color="#091126"
                emissive={b.color}
                emissiveIntensity={0.65}
                metalness={0.7}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Cinematic Portal */}
      {isCinematic && (
        <group ref={portalGroupRef} position={[0, 2.35, -12.4]} scale={0.001}>
          <GlowingPortal
            position={[0, 0, 0]}
            scale={1.35}
            color="#00f0ff"
            secondaryColor="#a855f7"
            reducedMotion={reducedMotion}
          />
          <VolumetricBeam
            position={[0, 4, 0]}
            color="#a855f7"
            topRadius={0.9}
            bottomRadius={5}
            height={14}
            opacity={0.14}
          />
        </group>
      )}
    </>
  );
}

