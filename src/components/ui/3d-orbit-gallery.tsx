"use client";

import dynamic from "next/dynamic";
import React from "react";

const EraArtifactUniverse = dynamic(
  () =>
    import("@/components/nebula/EraArtifactUniverse").then(
      (mod) => mod.EraArtifactUniverse
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] w-full items-center justify-center rounded-xl border border-stone-800 bg-[#0E1012] font-mono-archival text-xs text-stone-300">
        Loading The Internet Memory Universe...
      </div>
    ),
  }
);

export function OrbitArtifactGallery() {
  return <EraArtifactUniverse />;
}
