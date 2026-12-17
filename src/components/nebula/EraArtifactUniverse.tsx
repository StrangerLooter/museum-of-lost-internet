"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Compass, Clock, Layers, RotateCcw, Search } from "lucide-react";
import { buildUniverseDataset } from "@/lib/nebula/exhibit-adapter";
import {
  detectDeviceQualityTier,
  downgradeTier,
  getRenderConfigForTier,
} from "@/lib/nebula/device-capabilities";
import type {
  DeviceQualityTier,
  UniverseExhibit,
  UniverseMode,
} from "@/lib/nebula/types";
import { UniverseCanvas } from "./UniverseCanvas";
import { ExhibitInformationPanel } from "./ExhibitInformationPanel";
import { TimelineMode } from "./TimelineMode";

export function EraArtifactUniverse() {
  const dataset = useMemo(() => buildUniverseDataset(), []);
  const [mode, setMode] = useState<UniverseMode>("universe");
  const [selectedEraSlug, setSelectedEraSlug] = useState<string | null>(null);
  const [selectedExhibit, setSelectedExhibit] = useState<UniverseExhibit | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [tier, setTier] = useState<DeviceQualityTier>("MEDIUM");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const detected = detectDeviceQualityTier();
      setTier(detected);
      if (detected === "NO_WEBGL") {
        setMode("timeline");
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedExhibit(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const renderConfig = useMemo(() => getRenderConfigForTier(tier), [tier]);

  const matchingIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const set = new Set<string>();
    for (const ex of dataset.exhibits) {
      const hay = `${ex.name} ${ex.subtitle} ${ex.eraLabel} ${ex.summary}`.toLowerCase();
      if (hay.includes(q)) set.add(ex.id);
    }
    return set;
  }, [searchQuery, dataset.exhibits]);

  const filteredExhibits = useMemo(() => {
    return dataset.exhibits.filter((ex) => {
      if (selectedEraSlug && ex.eraSlug !== selectedEraSlug) return false;
      if (matchingIds && !matchingIds.has(ex.id)) return false;
      return true;
    });
  }, [dataset.exhibits, selectedEraSlug, matchingIds]);

  const resetView = () => {
    setSelectedEraSlug(null);
    setSelectedExhibit(null);
    setSearchQuery("");
  };

  return (
    <section
      aria-label="The Internet Memory Universe"
      className="space-y-4 rounded-2xl border border-[#DEDAD0] bg-[#141619] p-4 sm:p-6 text-[#F5EFE6]"
    >
      {/* Top Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Universe view mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "universe"}
            disabled={tier === "NO_WEBGL"}
            onClick={() => setMode("universe")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 rounded-md px-3.5 text-xs font-mono-archival font-medium cursor-pointer ${
              mode === "universe"
                ? "bg-[#0F766E] text-white"
                : "border border-stone-700 bg-stone-900 text-stone-300 hover:text-white"
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Universe Mode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "timeline"}
            onClick={() => setMode("timeline")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 rounded-md px-3.5 text-xs font-mono-archival font-medium cursor-pointer ${
              mode === "timeline"
                ? "bg-[#0F766E] text-white"
                : "border border-stone-700 bg-stone-900 text-stone-300 hover:text-white"
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Timeline Mode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "era"}
            onClick={() => setMode("era")}
            className={`min-h-[40px] inline-flex items-center gap-1.5 rounded-md px-3.5 text-xs font-mono-archival font-medium cursor-pointer ${
              mode === "era"
                ? "bg-[#0F766E] text-white"
                : "border border-stone-700 bg-stone-900 text-stone-300 hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Era Directory
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Highlight exhibits..."
              aria-label="Filter exhibits in the Internet Memory Universe"
              className="w-full min-h-[40px] rounded-md border border-stone-700 bg-stone-900 pl-8 pr-3 text-xs text-white placeholder:text-stone-400"
            />
          </div>

          {(selectedEraSlug || selectedExhibit || searchQuery) && (
            <button
              type="button"
              onClick={resetView}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-md border border-stone-700 bg-stone-900 px-3 text-xs font-mono-archival text-stone-200 hover:border-[#2DD4BF] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Overview
            </button>
          )}
        </div>
      </div>

      {/* 8-Era Navigation Pills */}
      <nav aria-label="Filter by historical era" className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedEraSlug(null)}
          className={`min-h-[34px] rounded-full px-3 text-[11px] font-mono-archival cursor-pointer ${
            selectedEraSlug === null
              ? "bg-white text-[#16181A] font-semibold"
              : "border border-stone-700 text-stone-300 hover:border-stone-500"
          }`}
        >
          All 8 Eras ({dataset.exhibits.length})
        </button>
        {dataset.eraNodes.map((node) => {
          const active = selectedEraSlug === node.era.slug;
          return (
            <button
              key={node.era.id}
              type="button"
              onClick={() =>
                setSelectedEraSlug(active ? null : node.era.slug)
              }
              className={`min-h-[34px] rounded-full px-3 text-[11px] font-mono-archival cursor-pointer border transition-colors ${
                active
                  ? "bg-[#0F766E] border-[#2DD4BF] text-white font-semibold"
                  : "border-stone-700 text-stone-300 hover:border-stone-500"
              }`}
            >
              {node.era.periodLabel} ({node.exhibitCount})
            </button>
          );
        })}
      </nav>

      {/* Main Split Stage: 3D/Timeline/Era View + HTML Exhibit Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8">
          {mode === "universe" && tier !== "NO_WEBGL" ? (
            <UniverseCanvas
              eraNodes={dataset.eraNodes}
              exhibits={dataset.exhibits}
              connections={dataset.connections}
              selectedEraSlug={selectedEraSlug}
              selectedExhibitId={selectedExhibit?.id ?? null}
              matchingIds={matchingIds}
              renderConfig={renderConfig}
              onSelectEra={(slug) =>
                setSelectedEraSlug((prev) => (prev === slug ? null : slug))
              }
              onSelectExhibit={(ex) => setSelectedExhibit(ex)}
              onPerformanceDegrade={() => setTier((prev) => downgradeTier(prev))}
            />
          ) : mode === "timeline" ? (
            <TimelineMode
              eraNodes={dataset.eraNodes}
              exhibits={filteredExhibits}
              events={dataset.events}
              selectedExhibitId={selectedExhibit?.id ?? null}
              onSelectExhibit={(ex) => setSelectedExhibit(ex)}
            />
          ) : (
            <div className="rounded-xl border border-stone-800 bg-[#0E1012] p-5 max-h-[540px] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredExhibits.map((ex) => {
                const active = selectedExhibit?.id === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExhibit(ex)}
                    className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                      active
                        ? "border-[#2DD4BF] bg-stone-900"
                        : "border-stone-800 bg-stone-950/60 hover:border-stone-600"
                    }`}
                  >
                    <span className="font-mono-archival text-[10px] text-[#2DD4BF]">
                      {ex.eraLabel} · {ex.dateLabel}
                    </span>
                    <h3 className="mt-1 font-serif-display text-lg font-semibold text-white">
                      {ex.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-400 line-clamp-2">
                      {ex.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <ExhibitInformationPanel
            exhibit={selectedExhibit}
            onClose={() => setSelectedExhibit(null)}
          />
        </div>
      </div>

      {/* Accessible Keyboard Directory (outside WebGL Canvas) */}
      <div className="pt-3 border-t border-stone-800">
        <p className="font-mono-archival text-[11px] text-stone-400 mb-2">
          Accessible Exhibit Index ({filteredExhibits.length} matching):
        </p>
        <div className="flex flex-wrap gap-1.5">
          {filteredExhibits.map((ex) => (
            <button
              key={`idx-${ex.id}`}
              type="button"
              onClick={() => setSelectedExhibit(ex)}
              className={`min-h-[32px] rounded px-2.5 text-xs font-mono-archival cursor-pointer ${
                selectedExhibit?.id === ex.id
                  ? "bg-[#0F766E] text-white"
                  : "bg-stone-900 text-stone-300 hover:bg-stone-800"
              }`}
            >
              {ex.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
