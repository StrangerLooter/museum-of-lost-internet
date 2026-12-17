"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const ERA_COLORS = [
  "#0D9488", // Teal
  "#D97706", // Phosphor Amber
  "#E7E5E4", // Archival Bone
  "#38BDF8", // CRT Cyan
];

export function ParticleSphere() {
  const groupRef = useRef<THREE.Group>(null);

  const particles = useMemo(() => {
    const items: { pos: [number, number, number]; color: string; size: number }[] = [];
    const count = 160;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 4.2;
      items.push({
        pos: [
          Math.cos(theta) * radius * r,
          y * r,
          Math.sin(theta) * radius * r,
        ],
        color: ERA_COLORS[i % ERA_COLORS.length],
        size: i % 5 === 0 ? 0.14 : 0.08,
      });
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, idx) => (
        <mesh key={idx} position={p.pos}>
          <sphereGeometry args={[p.size, 10, 10]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export function OrbitArtifactGallery() {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-xl border border-[#DEDAD0] bg-[#0E1012] p-6 text-center text-stone-300">
        <p className="font-mono-archival text-xs uppercase text-[#0F766E]">
          WebGL Context Unavailable
        </p>
        <p className="mt-2 text-sm">
          Displaying 2D fallback mode. All museum exhibits remain accessible.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-stone-800 bg-[#0E1012]">
      <Canvas
        camera={{ position: [-8, 1.5, 8], fov: 48 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <ParticleSphere />
        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-4 rounded bg-black/70 px-3 py-1.5 font-mono-archival text-[11px] text-stone-300">
        Drag to orbit · Scroll to zoom · 160 Era Artifact Nodes
      </div>
    </div>
  );
}
