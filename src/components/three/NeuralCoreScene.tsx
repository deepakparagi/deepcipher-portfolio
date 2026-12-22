"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uPulse;

  void main() {
    vLocalPos = position;
    float pulse = sin(position.x * 3.2 + uTime * 1.4) * cos(position.y * 3.2 - uTime * 1.1) * 0.045;
    pulse += uPulse * sin(length(position) * 8.0 - uTime * 10.0) * 0.09;
    vec3 displaced = position + normal * pulse;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uHover;
  uniform float uPulse;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    float wave = 0.5 + 0.5 * sin(vLocalPos.y * 4.5 - uTime * 1.8 + vLocalPos.x * 2.5);
    vec3 obsidian = vec3(0.03, 0.045, 0.085);
    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 indigo = vec3(0.31, 0.27, 0.90);
    vec3 violet = vec3(0.55, 0.36, 0.96);

    vec3 energy = mix(indigo, cyan, wave);
    energy = mix(energy, violet, fresnel * 0.45);
    energy = mix(energy, vec3(0.75, 0.97, 1.0), clamp(uPulse * 0.85, 0.0, 0.85));
    vec3 color = mix(obsidian, energy, fresnel * (0.85 + uHover * 0.35 + uPulse * 0.4) + 0.14 + uPulse * 0.18);
    float alpha = clamp(0.45 + fresnel * 0.55 + uPulse * 0.15, 0.0, 0.96);

    gl_FragColor = vec4(color, alpha);
  }
`;

function NeuralCoreMesh({
  isMobile,
  reducedMotion,
  scrollProgress,
  pulseTrigger,
  onPulse,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgress: number;
  pulseTrigger: number;
  onPulse?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const shockRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const hoverTarget = useRef(0);
  const pulseEnergy = useRef(0);
  const prevTrigger = useRef(pulseTrigger);
  const pointerSmooth = useRef(new THREE.Vector2(0, 0));

  const particleCount = isMobile ? 380 : 1150;

  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uPulse: { value: 0 },
    }),
    []
  );

  const { basePositions, particlePositions, particleColors, filamentPositions } = useMemo(() => {
    const base = new Float32Array(particleCount * 3);
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const cCyan = new THREE.Color("#22d3ee");
    const cIndigo = new THREE.Color("#6366f1");
    const cSilver = new THREE.Color("#cbd5e1");

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const radius = 2.1 + Math.pow(Math.random(), 0.7) * 3.1;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const mixColor = i % 5 === 0 ? cCyan : i % 3 === 0 ? cIndigo : cSilver;
      col[i * 3] = mixColor.r;
      col[i * 3 + 1] = mixColor.g;
      col[i * 3 + 2] = mixColor.b;
    }

    // Build neural filaments connecting inner cluster anchor nodes
    const anchors: THREE.Vector3[] = [];
    const anchorCount = isMobile ? 22 : 42;
    for (let i = 0; i < anchorCount; i++) {
      const a = (i / anchorCount) * Math.PI * 2;
      const r = 1.65 + (i % 3) * 0.35;
      anchors.push(
        new THREE.Vector3(
          Math.cos(a * 1.7) * r,
          Math.sin(a * 2.3) * r * 0.85,
          Math.sin(a * 1.1) * r
        )
      );
    }

    const lineCoords: number[] = [];
    for (let i = 0; i < anchors.length; i++) {
      for (let j = i + 1; j < anchors.length; j++) {
        if (anchors[i].distanceTo(anchors[j]) < 1.95) {
          lineCoords.push(
            anchors[i].x,
            anchors[i].y,
            anchors[i].z,
            anchors[j].x,
            anchors[j].y,
            anchors[j].z
          );
        }
      }
    }

    return {
      basePositions: base,
      particlePositions: pos,
      particleColors: col,
      filamentPositions: new Float32Array(lineCoords),
    };
  }, [particleCount, isMobile]);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        uniforms: shaderUniforms,
        transparent: true,
        depthWrite: false,
      }),
    [shaderUniforms]
  );

  useEffect(() => {
    return () => {
      shaderMat.dispose();
    };
  }, [shaderMat]);

  useEffect(() => {
    if (pulseTrigger !== prevTrigger.current) {
      prevTrigger.current = pulseTrigger;
      pulseEnergy.current = 1;
    }
  }, [pulseTrigger]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    pointerSmooth.current.x = THREE.MathUtils.lerp(pointerSmooth.current.x, state.pointer.x, 0.06);
    pointerSmooth.current.y = THREE.MathUtils.lerp(pointerSmooth.current.y, state.pointer.y, 0.06);

    pulseEnergy.current = Math.max(0, pulseEnergy.current - dt * 1.15);
    shaderUniforms.uTime.value = reducedMotion ? 0 : t;
    shaderUniforms.uHover.value = THREE.MathUtils.lerp(
      shaderUniforms.uHover.value,
      hoverTarget.current,
      0.08
    );
    shaderUniforms.uPulse.value = pulseEnergy.current;

    if (shockRef.current) {
      const progress = 1 - pulseEnergy.current;
      const shockScale = 1.2 + progress * 2.4;
      shockRef.current.scale.setScalar(shockScale);
      const mat = shockRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = pulseEnergy.current > 0.02 ? pulseEnergy.current * 0.65 : 0;
    }

    if (groupRef.current) {
      const targetRotY = pointerSmooth.current.x * 0.42 + scrollProgress * 1.4;
      const targetRotX = -pointerSmooth.current.y * 0.28 + scrollProgress * 0.45;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
      const scale = 1 + hoverTarget.current * 0.045 - scrollProgress * 0.14;
      groupRef.current.scale.setScalar(Math.max(0.75, scale));
    }

    if (!reducedMotion) {
      if (cageRef.current) {
        cageRef.current.rotation.y += dt * 0.16;
        cageRef.current.rotation.z -= dt * 0.09;
      }
      if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.24;
      if (ring2Ref.current) ring2Ref.current.rotation.x -= dt * 0.19;
      if (ring3Ref.current) ring3Ref.current.rotation.y += dt * 0.21;

      if (pointsRef.current) {
        const attr = pointsRef.current.geometry.getAttribute("position") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const mx = pointerSmooth.current.x * 2.8;
        const my = pointerSmooth.current.y * 2.2;

        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          const bx = basePositions[idx];
          const by = basePositions[idx + 1];
          const bz = basePositions[idx + 2];

          const driftX = Math.sin(t * 0.4 + i * 0.17) * 0.08;
          const driftY = Math.cos(t * 0.35 + i * 0.23) * 0.08;

          let tx = bx + driftX;
          let ty = by + driftY;
          const tz = bz;

          const dx = tx - mx;
          const dy = ty - my;
          const distSq = dx * dx + dy * dy;
          if (distSq < 2.25 && distSq > 0.001) {
            const force = (1.5 - Math.sqrt(distSq)) * 0.35;
            tx += (dx / Math.sqrt(distSq)) * force;
            ty += (dy / Math.sqrt(distSq)) * force;
          }

          arr[idx] = THREE.MathUtils.lerp(arr[idx], tx, 0.08);
          arr[idx + 1] = THREE.MathUtils.lerp(arr[idx + 1], ty, 0.08);
          arr[idx + 2] = tz;
        }
        attr.needsUpdate = true;
        pointsRef.current.rotation.y = t * 0.035;
      }
    }

    // Subtle camera parallax
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      pointerSmooth.current.x * 0.55,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      pointerSmooth.current.y * 0.35,
      0.04
    );
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-4, -3, 2]} intensity={1.8} color="#4f46e5" />
      <pointLight position={[0, 3, -4]} intensity={1.4} color="#8b5cf6" />

      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          pulseEnergy.current = 1;
          onPulse?.();
        }}
        onPointerOver={() => {
          hoverTarget.current = 1;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hoverTarget.current = 0;
          document.body.style.cursor = "auto";
        }}
      >
        {/* Expanding shockwave ring on click */}
        <mesh ref={shockRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <ringGeometry args={[1.18, 1.25, 64]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner custom GLSL energy core */}
        <mesh material={shaderMat}>
          <icosahedronGeometry args={[1.15, 4]} />
        </mesh>

        {/* Outer titanium geodesic cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.88}
            roughness={0.22}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Orbital gyro rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.95, 0.014, 16, 120]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.65} metalness={0.8} roughness={0.2} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 3, 0.2]}>
          <torusGeometry args={[2.28, 0.011, 16, 120]} />
          <meshStandardMaterial color="#6366f1" emissive="#4f46e5" emissiveIntensity={0.55} metalness={0.85} roughness={0.25} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -Math.PI / 5, 0]}>
          <torusGeometry args={[2.6, 0.008, 16, 120]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} transparent opacity={0.45} />
        </mesh>

        {/* Connecting neural filaments */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[filamentPositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.24} />
        </lineSegments>
      </group>

      {/* Interactive spatial particle field */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.042 : 0.032}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {!isMobile && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.55}
        />
      )}
    </>
  );
}

export default function NeuralCoreScene({
  isMobile,
  reducedMotion,
  scrollProgress,
  pulseTrigger = 0,
  onPulse,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgress: number;
  pulseTrigger?: number;
  onPulse?: () => void;
}) {
  const [internalPulse, setInternalPulse] = useState(0);
  const effectivePulse = pulseTrigger + internalPulse;

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 6.6], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <NeuralCoreMesh
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
        pulseTrigger={effectivePulse}
        onPulse={() => {
          setInternalPulse((p) => p + 1);
          onPulse?.();
        }}
      />
    </Canvas>
  );
}
