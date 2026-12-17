"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { DeviceRenderConfig } from "@/lib/nebula/device-capabilities";
import type {
  UniverseConnection,
  UniverseEraNode,
  UniverseExhibit,
} from "@/lib/nebula/types";
import { reportMuseumTelemetry } from "@/components/WebVitalsReporter";

interface UniverseCanvasProps {
  eraNodes: UniverseEraNode[];
  exhibits: UniverseExhibit[];
  connections: UniverseConnection[];
  selectedEraSlug: string | null;
  selectedExhibitId: string | null;
  matchingIds: Set<string> | null;
  renderConfig: DeviceRenderConfig;
  onSelectEra: (eraSlug: string) => void;
  onSelectExhibit: (exhibit: UniverseExhibit) => void;
  onPerformanceDegrade?: () => void;
}

function InstancedStarfield({
  count,
  geometry,
}: {
  count: number;
  geometry: THREE.SphereGeometry;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const matrices = useMemo(() => {
    const list: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / Math.max(1, count - 1)) * 2;
      const r = 15 + (i % 7) * 1.4;
      const theta = golden * i;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      dummy.position.set(
        Math.cos(theta) * rad * r,
        y * 6,
        Math.sin(theta) * rad * r
      );
      dummy.scale.setScalar(0.6 + (i % 3) * 0.35);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      mesh.setMatrixAt(i, matrices[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, matrices]);

  if (count === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]}>
      <meshBasicMaterial color="#475569" transparent opacity={0.45} />
    </instancedMesh>
  );
}

function CameraRig({
  focusTarget,
  controlsRef,
  isDocumentHidden,
  onPerformanceDegrade,
}: {
  focusTarget: [number, number, number] | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  isDocumentHidden: boolean;
  onPerformanceDegrade?: () => void;
}) {
  const { camera, invalidate } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 7, 15));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const animating = useRef(false);
  const slowFrames = useRef(0);
  const degradedOnce = useRef(false);

  useEffect(() => {
    if (focusTarget) {
      desiredTarget.current.set(focusTarget[0], focusTarget[1], focusTarget[2]);
      desiredPos.current.set(
        focusTarget[0] * 0.65 + 2.5,
        focusTarget[1] + 2.8,
        focusTarget[2] * 0.65 + 5.5
      );
    } else {
      desiredTarget.current.set(0, 0, 0);
      desiredPos.current.set(0, 7, 15);
    }
    animating.current = true;
    if (!isDocumentHidden) invalidate();
  }, [focusTarget, invalidate, isDocumentHidden]);

  useFrame((_, delta) => {
    if (isDocumentHidden) return;

    if (delta > 0.08 && !degradedOnce.current && onPerformanceDegrade) {
      slowFrames.current += 1;
      if (slowFrames.current >= 8) {
        degradedOnce.current = true;
        onPerformanceDegrade();
      }
    }

    if (!animating.current) return;
    const step = Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.05) {
      animating.current = false;
    } else {
      invalidate();
    }
  });

  return null;
}

export function UniverseCanvas({
  eraNodes,
  exhibits,
  connections,
  selectedEraSlug,
  selectedExhibitId,
  matchingIds,
  renderConfig,
  onSelectEra,
  onSelectExhibit,
  onPerformanceDegrade,
}: UniverseCanvasProps) {
  const [contextLost, setContextLost] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState(false);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  // Shared GPU geometries with explicit disposal on unmount
  const sharedGeometries = useMemo(() => {
    return {
      star: new THREE.SphereGeometry(0.05, 6, 6),
      core: new THREE.OctahedronGeometry(0.75, 0),
      torus: new THREE.TorusGeometry(0.9, 0.03, 8, 32),
      landmark: new THREE.BoxGeometry(0.68, 0.46, 0.06),
      artifact: new THREE.OctahedronGeometry(0.24, 0),
    };
  }, []);

  useEffect(() => {
    return () => {
      sharedGeometries.star.dispose();
      sharedGeometries.core.dispose();
      sharedGeometries.torus.dispose();
      sharedGeometries.landmark.dispose();
      sharedGeometries.artifact.dispose();
    };
  }, [sharedGeometries]);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!canvasEl) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
      reportMuseumTelemetry({
        kind: "webgl-failure",
        name: "UniverseWebGLContextLost",
      });
    };
    const onRestored = () => setContextLost(false);

    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);
    return () => {
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [canvasEl]);

  const focusTarget = useMemo<[number, number, number] | null>(() => {
    if (selectedExhibitId) {
      const ex = exhibits.find((e) => e.id === selectedExhibitId);
      if (ex) return ex.position;
    }
    if (selectedEraSlug) {
      const era = eraNodes.find((n) => n.era.slug === selectedEraSlug);
      if (era) return era.center;
    }
    return null;
  }, [selectedExhibitId, selectedEraSlug, exhibits, eraNodes]);

  if (contextLost) {
    return (
      <div className="flex h-[420px] sm:h-[520px] w-full flex-col items-center justify-center rounded-xl border border-stone-800 bg-[#0E1012] p-6 text-center text-stone-300">
        <p className="font-mono-archival text-xs uppercase text-[#2DD4BF]">
          WebGL Context Lost
        </p>
        <p className="mt-2 text-sm max-w-md">
          The browser reclaimed GPU memory. Switch to Timeline Mode above to
          continue exploring all historical exhibits.
        </p>
        <button
          type="button"
          onClick={() => setContextLost(false)}
          className="mt-4 min-h-[40px] rounded-md border border-stone-700 bg-stone-900 px-4 text-xs font-mono-archival text-white hover:border-[#2DD4BF] cursor-pointer"
        >
          Attempt WebGL Recovery
        </button>
      </div>
    );
  }

  return (
    <div
      className={`relative h-[380px] sm:h-[480px] lg:h-[520px] w-full overflow-hidden rounded-xl border border-stone-800 bg-[#0E1012] ${
        touchOrbitEnabled ? "touch-none" : "touch-pan-y"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={renderConfig.dpr}
        camera={{ position: [0, 7, 15], fov: 46, near: 0.1, far: 100 }}
        onCreated={({ gl }) => {
          setCanvasEl(gl.domElement);
        }}
      >
        <color attach="background" args={["#0E1012"]} />
        <ambientLight intensity={0.75} />
        <pointLight position={[8, 12, 8]} intensity={1.2} />

        {/* Central Archival Core */}
        <mesh position={[0, 0, 0]} geometry={sharedGeometries.core}>
          <meshStandardMaterial color="#0F766E" wireframe />
        </mesh>

        {/* Layer A: Instanced Ambient Starfield */}
        <InstancedStarfield
          count={renderConfig.ambientNodeCount}
          geometry={sharedGeometries.star}
        />

        {/* 8 Historical Era Sector Anchors */}
        {eraNodes.map((node) => {
          const isEraSelected = selectedEraSlug === node.era.slug;
          return (
            <group key={node.era.id} position={node.center}>
              <mesh
                geometry={sharedGeometries.torus}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectEra(node.era.slug);
                }}
              >
                <meshBasicMaterial
                  color={node.color}
                  transparent
                  opacity={isEraSelected ? 0.95 : 0.35}
                />
              </mesh>
              {renderConfig.allowLabels && (
                <Html
                  position={[0, 1.15, 0]}
                  center
                  distanceFactor={16}
                  style={{ pointerEvents: "none" }}
                >
                  <div className="whitespace-nowrap rounded border border-stone-700 bg-black/80 px-2 py-0.5 font-mono-archival text-[10px] text-stone-200">
                    {node.era.periodLabel}
                  </div>
                </Html>
              )}
            </group>
          );
        })}

        {/* Layer B: Historical Exhibits (Landmarks vs Artifacts) */}
        {exhibits.map((ex) => {
          const eraNode = eraNodes.find((n) => n.era.slug === ex.eraSlug);
          const color = eraNode?.color ?? "#2DD4BF";
          const isSelected = selectedExhibitId === ex.id;
          const isHovered = hoveredId === ex.id;
          const isDimmed =
            (matchingIds !== null && !matchingIds.has(ex.id)) ||
            (selectedEraSlug !== null && ex.eraSlug !== selectedEraSlug);

          return (
            <group key={ex.id} position={ex.position}>
              <mesh
                geometry={
                  ex.isLandmark
                    ? sharedGeometries.landmark
                    : sharedGeometries.artifact
                }
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectExhibit(ex);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(ex.id);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredId((prev) => (prev === ex.id ? null : prev));
                  document.body.style.cursor = "auto";
                }}
              >
                <meshStandardMaterial
                  color={isSelected ? "#FFFFFF" : color}
                  emissive={color}
                  emissiveIntensity={isSelected || isHovered ? 0.55 : 0.15}
                  transparent
                  opacity={isDimmed ? 0.2 : 0.95}
                />
              </mesh>

              {(isSelected || isHovered) && renderConfig.allowLabels && (
                <Html
                  position={[0, 0.52, 0]}
                  center
                  distanceFactor={12}
                  style={{ pointerEvents: "none" }}
                >
                  <div className="whitespace-nowrap rounded border border-[#2DD4BF] bg-[#0E1012]/95 px-2.5 py-1 text-center shadow-lg">
                    <div className="font-serif-display text-xs font-semibold text-white">
                      {ex.name}
                    </div>
                    <div className="font-mono-archival text-[9px] text-[#2DD4BF]">
                      {ex.dateLabel}
                    </div>
                  </div>
                </Html>
              )}
            </group>
          );
        })}

        {/* Layer C: Verified Historical Relationships */}
        {renderConfig.showConnections &&
          connections.map((conn) => (
            <Line
              key={conn.id}
              points={[conn.fromPos, conn.toPos]}
              color="#2DD4BF"
              lineWidth={1}
              transparent
              opacity={
                selectedExhibitId === conn.fromId ||
                selectedExhibitId === conn.toId
                  ? 0.85
                  : 0.22
              }
            />
          ))}

        <CameraRig
          focusTarget={focusTarget}
          controlsRef={controlsRef}
          isDocumentHidden={isDocumentHidden}
          onPerformanceDegrade={onPerformanceDegrade}
        />
        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={4}
          maxDistance={28}
        />
      </Canvas>

      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="rounded bg-black/75 px-3 py-1.5 font-mono-archival text-[11px] text-stone-300">
          Drag to orbit · Scroll to zoom · Click frame to inspect ({renderConfig.tier} tier)
        </div>
        <button
          type="button"
          onClick={() => setTouchOrbitEnabled((prev) => !prev)}
          className="pointer-events-auto md:hidden min-h-[36px] rounded border border-stone-700 bg-stone-900/90 px-3 font-mono-archival text-[11px] text-stone-200 cursor-pointer"
        >
          {touchOrbitEnabled ? "Lock Page Scroll" : "Enable Touch Orbit"}
        </button>
      </div>
    </div>
  );
}
