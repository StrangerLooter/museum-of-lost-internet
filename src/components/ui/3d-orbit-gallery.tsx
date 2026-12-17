"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const ERA_COLORS = [
  "#0D9488", // Teal
  "#D97706", // Phosphor Amber
  "#E7E5E4", // Archival Bone
  "#38BDF8", // CRT Cyan
];

const PARTICLE_COUNT = 160;

export function ParticleSphere() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { matrices, colors } = useMemo(() => {
    const matList: THREE.Matrix4[] = [];
    const colList: THREE.Color[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const dummy = new THREE.Object3D();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 4.2;
      const scale = i % 5 === 0 ? 1.5 : 0.9;

      dummy.position.set(
        Math.cos(theta) * radius * r,
        y * r,
        Math.sin(theta) * radius * r
      );
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      matList.push(dummy.matrix.clone());
      colList.push(new THREE.Color(ERA_COLORS[i % ERA_COLORS.length]));
    }

    return { matrices: matList, colors: colList };
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      mesh.setMatrixAt(i, matrices[i]);
      mesh.setColorAt(i, colors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [matrices, colors]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[0.09, 10, 10]} />
      <meshStandardMaterial roughness={0.35} metalness={0.15} />
    </instancedMesh>
  );
}

export function OrbitArtifactGallery() {
  const [contextLost, setContextLost] = useState(false);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = canvasElRef.current;
    if (!el) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);

    el.addEventListener("webglcontextlost", onLost);
    el.addEventListener("webglcontextrestored", onRestored);
    return () => {
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", onRestored);
    };
  }, []);

  if (contextLost) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-xl border border-[#DEDAD0] bg-[#0E1012] p-6 text-center text-stone-300">
        <p className="font-mono-archival text-xs uppercase text-[#2DD4BF]">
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
        frameloop="demand"
        camera={{ position: [-8, 1.5, 8], fov: 48 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          canvasElRef.current = gl.domElement;
        }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.4} />
        <ParticleSphere />
        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-4 rounded bg-black/70 px-3 py-1.5 font-mono-archival text-[11px] text-stone-300">
        Drag to orbit · Scroll to zoom · 160 Instanced Era Nodes (Demand Rendered)
      </div>
    </div>
  );
}
