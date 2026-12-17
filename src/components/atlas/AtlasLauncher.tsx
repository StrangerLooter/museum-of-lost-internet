"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Globe2 } from "lucide-react";
import type { AtlasNode, HistoricalEra } from "@/lib/domain/types";

const LazyAtlas = dynamic(
  () =>
    import("@/components/atlas/InternetHistoryAtlas").then(
      (mod) => mod.InternetHistoryAtlas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl border border-[#DEDAD0] bg-white p-8 text-center font-mono-archival text-xs text-[#4A4E54]">
        Loading Internet History Atlas…
      </div>
    ),
  }
);

export function AtlasLauncher({
  nodes,
  eras,
}: {
  nodes: AtlasNode[];
  eras: HistoricalEra[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <section aria-label="Internet History Atlas" className="mt-8">
      {!open ? (
        <div className="rounded-xl border border-[#DEDAD0] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono-archival text-xs font-semibold text-[#0F766E]">
              Geographic Companion
            </p>
            <h2 className="mt-1 font-serif-display text-xl font-semibold text-[#16181A]">
              Explore the Internet History Atlas (1969–2015)
            </h2>
            <p className="mt-1 text-xs text-[#4A4E54]">
              Lazy-loaded interactive world map plotting verified founding cities
              of ARPANET, CERN, Mosaic, GeoCities, Friendster, and more.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-[44px] shrink-0 inline-flex items-center justify-center gap-2 rounded-md bg-[#16181A] px-4 text-xs font-mono-archival font-medium text-white hover:bg-[#0F766E] cursor-pointer"
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            Open History Atlas
          </button>
        </div>
      ) : (
        <LazyAtlas nodes={nodes} eras={eras} />
      )}
    </section>
  );
}
