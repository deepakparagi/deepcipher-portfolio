"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ARCHITECTURE_STAGES, ArchitectureStage } from "@/data/portfolioData";

function StageGeometry({ kind }: { kind: ArchitectureStage["geometry"] }) {
  switch (kind) {
    case "icosahedron":
      return <icosahedronGeometry args={[0.48, 0]} />;
    case "box":
      return <boxGeometry args={[0.72, 0.72, 0.72]} />;
    case "octahedron":
      return <octahedronGeometry args={[0.52, 0]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[0.48, 0]} />;
    case "torusKnot":
      return <torusKnotGeometry args={[0.34, 0.11, 72, 12]} />;
    case "sphere":
    default:
      return <sphereGeometry args={[0.46, 24, 24]} />;
  }
}

function DataPulse({
  curve,
  offset,
  speed,
  reducedMotion,
}: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  speed: number;
  reducedMotion: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = reducedMotion ? offset : (state.clock.getElapsedTime() * speed + offset) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <mesh ref={pulseRef}>
      <sphereGeometry args={[0.085, 12, 12]} />
      <meshStandardMaterial
        color="#22d3ee"
        emissive="#22d3ee"
        emissiveIntensity={2.2}
      />
    </mesh>
  );
}

function PipelineStageNode({
  stage,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  reducedMotion,
}: {
  stage: ArchitectureStage;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetScale = isSelected ? 1.24 : isHovered ? 1.14 : 1.0;
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
      if (!reducedMotion) {
        meshRef.current.rotation.y += dt * (isSelected ? 0.9 : 0.35);
        meshRef.current.rotation.x += dt * 0.15;
      }
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z -= dt * 0.55;
    }
  });

  return (
    <group position={stage.position}>
      <mesh
        ref={meshRef}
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
        <StageGeometry kind={stage.geometry} />
        <meshStandardMaterial
          color={isSelected || isHovered ? stage.color : "#64748b"}
          emissive={stage.color}
          emissiveIntensity={isSelected ? 0.85 : isHovered ? 0.5 : 0.18}
          metalness={0.78}
          roughness={0.22}
        />
      </mesh>

      {/* Orbital selection halo */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.74, isSelected ? 0.022 : 0.012, 12, 64]} />
        <meshStandardMaterial
          color={stage.color}
          emissive={stage.color}
          emissiveIntensity={isSelected ? 1.1 : 0.25}
          transparent
          opacity={isSelected || isHovered ? 0.95 : 0.35}
        />
      </mesh>

      <Html position={[0, -0.98, 0]} center distanceFactor={9} zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={onSelect}
          className={`px-2.5 py-1 rounded-md font-mono text-[11px] whitespace-nowrap border transition-colors cursor-pointer ${
            isSelected
              ? "bg-cyan-400/20 border-cyan-400 text-cyan-200"
              : "bg-[#0a0c12]/90 border-slate-700/80 text-slate-300 hover:border-slate-500"
          }`}
        >
          {stage.step} · {stage.shortLabel}
        </button>
      </Html>
    </group>
  );
}

function PipelineGraph({
  selectedId,
  onSelect,
  traceBoost,
  reducedMotion,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  traceBoost: boolean;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const curve = useMemo(() => {
    const pts = ARCHITECTURE_STAGES.map((s) => new THREE.Vector3(...s.position));
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 96, 0.024, 8, false), [curve]);

  const ambientStars = useMemo(() => {
    const arr = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    return arr;
  }, []);

  return (
    <>
      <fog attach="fog" args={["#040508", 8, 22]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 4, 4]} intensity={2.4} color="#22d3ee" />
      <pointLight position={[-5, -2, 3]} intensity={1.7} color="#4f46e5" />
      <pointLight position={[5, -2, 3]} intensity={1.7} color="#8b5cf6" />

      {/* Spatial architectural horizon grid */}
      <gridHelper args={[26, 26, "#1b2438", "#0d121f"]} position={[0, -2.05, 0]} />

      {/* Ambient depth motes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ambientStars, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#64748b" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
      </points>

      {/* 3D pipeline conduit */}
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#4f46e5"
          emissiveIntensity={0.45}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Travelling data pulses */}
      <DataPulse curve={curve} offset={0.0} speed={traceBoost ? 0.42 : 0.16} reducedMotion={reducedMotion} />
      <DataPulse curve={curve} offset={0.33} speed={traceBoost ? 0.42 : 0.16} reducedMotion={reducedMotion} />
      <DataPulse curve={curve} offset={0.66} speed={traceBoost ? 0.42 : 0.16} reducedMotion={reducedMotion} />

      {ARCHITECTURE_STAGES.map((stage) => (
        <PipelineStageNode
          key={stage.id}
          stage={stage}
          isSelected={stage.id === selectedId}
          isHovered={stage.id === hoveredId}
          onSelect={() => onSelect(stage.id)}
          onHover={(h) => setHoveredId(h ? stage.id : null)}
          reducedMotion={reducedMotion}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
        autoRotate={!reducedMotion && !hoveredId}
        autoRotateSpeed={0.35}
      />
    </>
  );
}

export default function ArchitectureScene3D({
  selectedId,
  onSelect,
  traceBoost,
  isMobile,
  reducedMotion,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  traceBoost: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 1.3, isMobile ? 11.5 : 8.8], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <PipelineGraph
        selectedId={selectedId}
        onSelect={onSelect}
        traceBoost={traceBoost}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
