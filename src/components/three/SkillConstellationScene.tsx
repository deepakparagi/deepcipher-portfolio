"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { SkillDomain, SkillNode, VERIFIED_SKILLS } from "@/data/portfolioData";

const DOMAIN_COLORS: Record<SkillDomain, string> = {
  Programming: "#38bdf8",
  "AI / ML": "#8b5cf6",
  "GenAI / LLM": "#22d3ee",
  Backend: "#6366f1",
  Frontend: "#a5b4fc",
  Databases: "#06b6d4",
  "Developer Tools": "#94a3b8",
};

function ConstellationNode({
  skill,
  isSelected,
  isHovered,
  dimmed,
  onSelect,
  onHover,
  reducedMotion,
}: {
  skill: SkillNode;
  isSelected: boolean;
  isHovered: boolean;
  dimmed: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const color = DOMAIN_COLORS[skill.domain];

  useFrame(() => {
    if (!ref.current) return;
    const s = isSelected ? 1.5 : isHovered ? 1.3 : dimmed ? 0.85 : 1.0;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
  });

  return (
    <group position={skill.position}>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = "auto";
        }}
      >
        <icosahedronGeometry args={[skill.tier === "Core Skill" ? 0.22 : 0.16, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected ? 1.2 : isHovered ? 0.8 : dimmed ? 0.08 : 0.35}
          metalness={0.65}
          roughness={0.25}
          transparent
          opacity={dimmed ? 0.35 : 0.95}
        />
      </mesh>
      {(isSelected || isHovered || (!reducedMotion && skill.tier === "Core Skill")) && (
        <Html position={[0, 0.36, 0]} center distanceFactor={9} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={onSelect}
            className={`px-2 py-0.5 rounded font-mono text-[10px] whitespace-nowrap border cursor-pointer transition-colors ${
              isSelected
                ? "bg-cyan-400/20 border-cyan-300 text-cyan-100"
                : "bg-[#0a0c12]/80 border-slate-700/70 text-slate-300"
            }`}
          >
            {skill.name}
          </button>
        </Html>
      )}
    </group>
  );
}

function ConstellationGraph({
  selectedId,
  activeDomain,
  onSelect,
  reducedMotion,
}: {
  selectedId: string;
  activeDomain: "All" | SkillDomain;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const groupRef = useRef<THREE.Group>(null);

  const edgePositions = useMemo(() => {
    const coords: number[] = [];
    for (let i = 0; i < VERIFIED_SKILLS.length; i++) {
      for (let j = i + 1; j < VERIFIED_SKILLS.length; j++) {
        const a = VERIFIED_SKILLS[i];
        const b = VERIFIED_SKILLS[j];
        const pA = new THREE.Vector3(...a.position);
        const pB = new THREE.Vector3(...b.position);
        if (a.domain === b.domain || pA.distanceTo(pB) < 2.2) {
          coords.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
        }
      }
    }
    return new Float32Array(coords);
  }, []);

  useFrame((_, delta) => {
    if (!reducedMotion && groupRef.current && !hoveredId) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 4, 4]} intensity={2} color="#22d3ee" />
      <pointLight position={[-5, -3, -4]} intensity={1.8} color="#4f46e5" />

      <group ref={groupRef}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#64748b" transparent opacity={0.22} />
        </lineSegments>

        {VERIFIED_SKILLS.map((skill) => (
          <ConstellationNode
            key={skill.id}
            skill={skill}
            isSelected={skill.id === selectedId}
            isHovered={skill.id === hoveredId}
            dimmed={activeDomain !== "All" && skill.domain !== activeDomain}
            onSelect={() => onSelect(skill.id)}
            onHover={(h) => setHoveredId(h ? skill.id : null)}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export default function SkillConstellationScene({
  selectedId,
  activeDomain,
  onSelect,
  isMobile,
  reducedMotion,
}: {
  selectedId: string;
  activeDomain: "All" | SkillDomain;
  onSelect: (id: string) => void;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0.5, isMobile ? 8.8 : 7.4], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ConstellationGraph
        selectedId={selectedId}
        activeDomain={activeDomain}
        onSelect={onSelect}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
