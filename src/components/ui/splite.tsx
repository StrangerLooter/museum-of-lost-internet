"use client";

import dynamic from "next/dynamic";
import React, { Component, Suspense, useSyncExternalStore } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#0E1012] font-mono-archival text-xs text-stone-400">
      Initializing 3D Exhibit...
    </div>
  ),
});

class SplineErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SplineSceneProps {
  scene: string;
  className?: string;
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const fallbackUI = (
    <div className="flex h-full w-full flex-col items-center justify-center border border-stone-800 bg-[#0E1012] p-6 text-center">
      <span className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E]">
        2D Archival Fallback
      </span>
      <p className="mt-2 max-w-xs text-xs text-stone-400">
        Interactive 3D scene paused for reduced-motion or WebGL compatibility.
      </p>
    </div>
  );

  if (reducedMotion) return fallbackUI;

  return (
    <SplineErrorBoundary fallback={fallbackUI}>
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-[#0E1012] font-mono-archival text-xs text-stone-400">
            Loading 3D Scene...
          </div>
        }
      >
        <Spline scene={scene} className={className} />
      </Suspense>
    </SplineErrorBoundary>
  );
}
