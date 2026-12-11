import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ISLANDS, PROJECTS_DATA } from '../../data/portfolioData';
import { GlowingPortal, VolumetricBeam } from './UniverseEffects';

/**
 * Shared Roblox-inspired blocky floating island base with glowing underside crystal & trim.
 */
function IslandBase({ island, isSelected, onSelect, children }) {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isSelected ? 0.9 : 0.35);
    }
  });

  const r = island.radius;

  return (
    <group position={island.position}>
      {/* Main Top Blocky Deck */}
      <mesh
        position={[0, -0.35, 0]}
        receiveShadow
        castShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelect(island.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <cylinderGeometry args={[r, r * 0.88, 0.7, 8]} />
        <meshStandardMaterial
          color="#0b132b"
          emissive={island.color}
          emissiveIntensity={hovered || isSelected ? 0.32 : 0.14}
          roughness={0.4}
          metalness={0.65}
        />
      </mesh>

      {/* Blocky Floating Underside Tiers */}
      <mesh position={[0, -1.2, 0]}>
        <boxGeometry args={[r * 1.15, 1.0, r * 1.15]} />
        <meshStandardMaterial color="#070d20" roughness={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[0, -2.25, 0]}>
        <boxGeometry args={[r * 0.65, 1.1, r * 0.65]} />
        <meshStandardMaterial
          color="#060b1c"
          emissive={island.color}
          emissiveIntensity={0.25}
        />
      </mesh>
      {/* Glowing Bottom Crystal Spike */}
      <mesh position={[0, -3.3, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[r * 0.28, 1.5, 4]} />
        <meshStandardMaterial
          color={island.color}
          emissive={island.color}
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Neon Perimeter Ring */}
      <mesh ref={ringRef} position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[r - 0.3, r - 0.08, 32]} />
        <meshBasicMaterial
          color={island.color}
          transparent
          opacity={hovered || isSelected ? 0.95 : 0.52}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Island Floating Header */}
      <Text
        position={[0, 6.2, 0]}
        fontSize={0.78}
        color={island.color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.04}
        outlineColor="#020617"
      >
        {`0${island.number}. ${island.shortLabel}`}
      </Text>

      {/* Interactive Badge Hint on Hover */}
      {hovered && (
        <Html position={[0, 7.2, 0]} center distanceFactor={24}>
          <div
            style={{
              padding: '6px 12px',
              borderRadius: '999px',
              background: 'rgba(6, 12, 30, 0.9)',
              border: `1px solid ${island.color}`,
              color: '#f8fafc',
              fontSize: '12px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            Click to explore {island.name}
          </div>
        </Html>
      )}

      {children}
    </group>
  );
}

/**
 * Island 1: About Me Sanctuary
 */
function AboutIsland({ island, isSelected, onSelect, reducedMotion }) {
  const holoRef = useRef();
  useFrame((state, delta) => {
    if (!reducedMotion && holoRef.current) {
      holoRef.current.rotation.y += delta * 0.65;
      holoRef.current.position.y = 2.6 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      {/* Central Holographic Monolith */}
      <mesh position={[0, 1.35, -1.8]} onClick={() => onSelect('about')}>
        <boxGeometry args={[2.6, 2.7, 0.4]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#00f0ff"
          emissiveIntensity={0.55}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
      {/* Floating Holo Octahedron */}
      <mesh ref={holoRef} position={[0, 2.6, 1.2]} onClick={() => onSelect('about')}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>
      {/* Blocky Cyber Trees / Pillars */}
      {[
        [-3.4, 0, -2.2],
        [3.4, 0, -2.2],
        [-3.2, 0, 2.6],
        [3.2, 0, 2.6],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[0.45, 1.8, 0.45]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <boxGeometry args={[1.25, 1.1, 1.25]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#00f0ff"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>
      ))}
    </IslandBase>
  );
}

/**
 * Island 2: AI Universe Lab (Neural Core + Python / NumPy / Pandas Racks)
 */
function AIUniverseIsland({ island, isSelected, onSelect, reducedMotion }) {
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.8;
    if (ring1Ref.current) ring1Ref.current.rotation.x += delta * 1.1;
    if (ring2Ref.current) ring2Ref.current.rotation.y -= delta * 1.2;
  });

  const racks = [
    { x: -3.2, z: -1.8, label: 'PYTHON', color: '#38bdf8' },
    { x: 0, z: -3.2, label: 'SCIKIT', color: '#a855f7' },
    { x: 3.2, z: -1.8, label: 'LIGHTGBM', color: '#00f0ff' },
  ];

  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      {/* Central Neural Core */}
      <group position={[0, 2.4, 0.4]} onClick={() => onSelect('ai')}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.45, 0.06, 12, 36]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[1.75, 0.05, 12, 36]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
      </group>

      <VolumetricBeam position={[0, 4.5, 0.4]} color="#a855f7" height={9} opacity={0.1} />

      {/* Blocky AI Server Racks */}
      {racks.map((rack, idx) => (
        <group
          key={idx}
          position={[rack.x, 1.3, rack.z]}
          onClick={() => onSelect('ai')}
        >
          <mesh castShadow>
            <boxGeometry args={[1.35, 2.6, 1.0]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={rack.color}
              emissiveIntensity={0.45}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
          <Text position={[0, 1.75, 0]} fontSize={0.36} color={rack.color} anchorX="center">
            {rack.label}
          </Text>
        </group>
      ))}
    </IslandBase>
  );
}

/**
 * Island 3: Developer City Skyline
 */
function DeveloperCityIsland({ island, isSelected, onSelect }) {
  const towers = [
    { x: -3.2, z: -2.0, h: 4.5, w: 1.4, color: '#3b82f6', label: 'LANG' },
    { x: -1.1, z: -3.2, h: 5.4, w: 1.5, color: '#00f0ff', label: 'WEB' },
    { x: 1.3, z: -3.0, h: 4.9, w: 1.4, color: '#8b5cf6', label: 'BACK' },
    { x: 3.4, z: -1.6, h: 4.1, w: 1.3, color: '#ec4899', label: 'CYBER' },
    { x: 2.2, z: 2.2, h: 3.4, w: 1.3, color: '#38bdf8', label: 'TOOLS' },
  ];

  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      {towers.map((t, i) => (
        <group key={i} position={[t.x, t.h / 2, t.z]} onClick={() => onSelect('devcity')}>
          <mesh castShadow>
            <boxGeometry args={[t.w, t.h, t.w]} />
            <meshStandardMaterial
              color="#0b132b"
              emissive={t.color}
              emissiveIntensity={0.42}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          {/* Glowing Rooftop Cap */}
          <mesh position={[0, t.h / 2 + 0.14, 0]}>
            <boxGeometry args={[t.w * 0.8, 0.22, t.w * 0.8]} />
            <meshBasicMaterial color={t.color} />
          </mesh>
          <Text position={[0, t.h / 2 + 0.65, 0]} fontSize={0.32} color="#f8fafc" anchorX="center">
            {t.label}
          </Text>
        </group>
      ))}
    </IslandBase>
  );
}

/**
 * Island 4: Project Galaxy (Interactive Project Portals)
 */
function ProjectGalaxyIsland({
  island,
  isSelected,
  onSelect,
  onSelectProject,
  reducedMotion,
}) {
  const portalCoords = [
    { pos: [-3.6, 1.8, -1.6], rot: [0, 0.4, 0] },
    { pos: [-1.2, 1.8, -3.5], rot: [0, 0.15, 0] },
    { pos: [1.4, 1.8, -3.5], rot: [0, -0.15, 0] },
    { pos: [3.7, 1.8, -1.6], rot: [0, -0.4, 0] },
  ];

  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      {PROJECTS_DATA.slice(0, 4).map((proj, idx) => {
        const slot = portalCoords[idx];
        return (
          <group key={proj.id} position={slot.pos} rotation={slot.rot}>
            <GlowingPortal
              position={[0, 0, 0]}
              scale={0.62}
              color={proj.accent}
              secondaryColor="#00f0ff"
              reducedMotion={reducedMotion}
              onClick={(e) => {
                e.stopPropagation();
                onSelect('projects');
                onSelectProject(proj);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            />
            <Text
              position={[0, 2.0, 0]}
              fontSize={0.28}
              maxWidth={2.5}
              textAlign="center"
              color="#f8fafc"
              anchorX="center"
            >
              {`P${idx + 1}: ${proj.category}`}
            </Text>
          </group>
        );
      })}
    </IslandBase>
  );
}

/**
 * Island 5: Achievements Gallery
 */
function AchievementsIsland({ island, isSelected, onSelect, reducedMotion }) {
  const trophyRef = useRef();
  useFrame((_, delta) => {
    if (!reducedMotion && trophyRef.current) {
      trophyRef.current.rotation.y += delta * 0.85;
    }
  });

  const pedestals = [
    [-2.8, 0, -2.0],
    [2.8, 0, -2.0],
    [-2.8, 0, 2.2],
    [2.8, 0, 2.2],
  ];

  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      {/* Central Trophy Beacon */}
      <group position={[0, 1.2, 0]} onClick={() => onSelect('achievements')}>
        <mesh position={[0, -0.6, 0]}>
          <boxGeometry args={[1.6, 1.2, 1.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh ref={trophyRef} position={[0, 0.9, 0]}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={1.2}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* 4 Holographic Certification Pillars */}
      {pedestals.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]} onClick={() => onSelect('achievements')}>
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[1.0, 1.5, 1.0]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <boxGeometry args={[1.2, 1.0, 0.14]} />
            <meshStandardMaterial
              color="#00f0ff"
              emissive={idx % 2 === 0 ? '#fbbf24' : '#00f0ff'}
              emissiveIntensity={0.7}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      ))}
    </IslandBase>
  );
}

/**
 * Island 6: Contact Portal Spire
 */
function ContactIsland({ island, isSelected, onSelect, reducedMotion }) {
  return (
    <IslandBase island={island} isSelected={isSelected} onSelect={onSelect}>
      <GlowingPortal
        position={[0, 2.3, -1.2]}
        scale={1.05}
        color="#ec4899"
        secondaryColor="#00f0ff"
        reducedMotion={reducedMotion}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('contact');
        }}
      />
      <VolumetricBeam position={[0, 5.2, -1.2]} color="#ec4899" height={10} opacity={0.1} />
      {['EMAIL', 'LINKEDIN', 'GITHUB', 'RESUME'].map((label, idx) => {
        const x = -3.0 + idx * 2.0;
        return (
          <group key={label} position={[x, 0.8, 2.2]} onClick={() => onSelect('contact')}>
            <mesh>
              <boxGeometry args={[1.0, 1.6, 0.6]} />
              <meshStandardMaterial
                color="#0f172a"
                emissive="#ec4899"
                emissiveIntensity={0.5}
              />
            </mesh>
            <Text position={[0, 1.2, 0]} fontSize={0.26} color="#fbcfe8" anchorX="center">
              {label}
            </Text>
          </group>
        );
      })}
    </IslandBase>
  );
}

export default function FloatingIslands({
  selectedIslandId,
  onSelectIsland,
  onSelectProject,
  reducedMotion = false,
}) {
  return (
    <group>
      {ISLANDS.map((island) => {
        switch (island.id) {
          case 'about':
            return (
              <AboutIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
                reducedMotion={reducedMotion}
              />
            );
          case 'ai':
            return (
              <AIUniverseIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
                reducedMotion={reducedMotion}
              />
            );
          case 'devcity':
            return (
              <DeveloperCityIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
              />
            );
          case 'projects':
            return (
              <ProjectGalaxyIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
                onSelectProject={onSelectProject}
                reducedMotion={reducedMotion}
              />
            );
          case 'achievements':
            return (
              <AchievementsIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
                reducedMotion={reducedMotion}
              />
            );
          case 'contact':
            return (
              <ContactIsland
                key={island.id}
                island={island}
                isSelected={selectedIslandId === island.id}
                onSelect={onSelectIsland}
                reducedMotion={reducedMotion}
              />
            );
          default:
            return null;
        }
      })}
    </group>
  );
}

