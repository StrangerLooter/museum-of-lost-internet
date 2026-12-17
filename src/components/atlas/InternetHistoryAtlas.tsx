"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  MapPin,
  RotateCcw,
} from "lucide-react";
import type { AtlasNode, HistoricalEra } from "@/lib/domain/types";

/**
 * Equirectangular projection onto a 1000x500 SVG viewport.
 */
function projectCoords(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 1000;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

/** Simplified continental outlines (Public-Domain Natural Earth style) */
const CONTINENT_PATHS = [
  // North & Central America
  "M 95,85 L 155,70 L 235,78 L 285,110 L 265,155 L 238,195 L 205,220 L 185,205 L 150,175 L 118,145 L 95,110 Z",
  // South America
  "M 235,235 L 285,245 L 325,285 L 315,345 L 280,415 L 255,445 L 242,380 L 230,310 Z",
  // Europe
  "M 465,88 L 525,78 L 575,85 L 585,128 L 548,148 L 495,152 L 468,132 Z",
  // Africa
  "M 468,168 L 542,165 L 592,205 L 605,265 L 568,350 L 525,365 L 495,295 L 458,235 Z",
  // Asia
  "M 578,78 L 695,70 L 815,88 L 875,118 L 845,175 L 795,215 L 735,238 L 675,225 L 615,195 L 582,145 Z",
  // Australia / Oceania
  "M 785,305 L 855,302 L 885,345 L 860,382 L 795,372 Z",
];

export function InternetHistoryAtlas({
  nodes,
  eras,
}: {
  nodes: AtlasNode[];
  eras: HistoricalEra[];
}) {
  const minYear = 1969;
  const maxYear = 2015;
  const [selectedYear, setSelectedYear] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const y = new URLSearchParams(window.location.search).get("atlasYear");
      if (y) {
        const parsed = Number.parseInt(y, 10);
        if (Number.isFinite(parsed) && parsed >= minYear && parsed <= maxYear) {
          return parsed;
        }
      }
    } catch {
      // Ignore URL parse errors
    }
    return null;
  });
  const [selectedEra, setSelectedEra] = useState<string>("all");
  const [activeNodeId, setActiveNodeId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      try {
        const focus = new URLSearchParams(window.location.search).get("atlasFocus");
        if (focus && nodes.some((n) => n.id === focus)) {
          return focus;
        }
      } catch {
        // Ignore URL parse errors
      }
    }
    return nodes[0]?.id ?? "";
  });

  const syncUrlState = (year: number | null, focusId: string) => {
    try {
      const url = new URL(window.location.href);
      if (year !== null) {
        url.searchParams.set("atlasYear", String(year));
      } else {
        url.searchParams.delete("atlasYear");
      }
      if (focusId) {
        url.searchParams.set("atlasFocus", focusId);
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history API errors
    }
  };

  const visibleNodes = useMemo(() => {
    return nodes.filter((node) => {
      if (selectedEra !== "all" && node.eraSlug !== selectedEra) return false;
      if (selectedYear !== null && node.year > selectedYear) return false;
      return true;
    });
  }, [nodes, selectedEra, selectedYear]);

  const activeNode =
    visibleNodes.find((n) => n.id === activeNodeId) ??
    visibleNodes[0] ??
    nodes[0];

  const handleSelectNode = (node: AtlasNode) => {
    setActiveNodeId(node.id);
    syncUrlState(selectedYear, node.id);
  };

  const stepYear = (delta: number) => {
    const base = selectedYear ?? minYear;
    const next = Math.min(maxYear, Math.max(minYear, base + delta));
    setSelectedYear(next);
    syncUrlState(next, activeNode?.id ?? "");
  };

  const resetFilters = () => {
    setSelectedYear(null);
    setSelectedEra("all");
    syncUrlState(null, nodes[0]?.id ?? "");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "[") {
      e.preventDefault();
      stepYear(-1);
    } else if (e.key === "]") {
      e.preventDefault();
      stepYear(1);
    } else if (e.key === "0") {
      e.preventDefault();
      resetFilters();
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive Internet History Atlas. Press [ or ] to step years, or 0 to reset."
      className="rounded-xl border border-[#DEDAD0] bg-white p-5 sm:p-6 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EDE6] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono-archival text-xs font-semibold text-[#0F766E]">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            Internet History Atlas (1969–2015)
          </div>
          <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
            Geographic Origins of the Lost Web
          </h2>
          <p className="mt-1 text-xs text-[#4A4E54]">
            Explore verified founding cities of early networks and lost platforms.
            Keyboard: <kbd className="rounded border border-[#DEDAD0] px-1">[</kbd>{" "}
            / <kbd className="rounded border border-[#DEDAD0] px-1">]</kbd> step
            year, <kbd className="rounded border border-[#DEDAD0] px-1">0</kbd>{" "}
            show all.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="atlas-era-select" className="sr-only">
            Filter Atlas by Era
          </label>
          <select
            id="atlas-era-select"
            value={selectedEra}
            onChange={(e) => setSelectedEra(e.target.value)}
            className="min-h-[40px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-xs font-mono-archival text-[#16181A]"
          >
            <option value="all">All Eras ({nodes.length} nodes)</option>
            {eras.map((era) => (
              <option key={era.id} value={era.slug}>
                {era.periodLabel} — {era.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-md border border-[#DEDAD0] bg-white px-3 text-xs font-mono-archival text-[#16181A] hover:border-[#0D9488] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Chronological Scrubber */}
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-[#DEDAD0] bg-[#F7F5F0] p-3">
        <button
          type="button"
          onClick={() => stepYear(-1)}
          aria-label="Previous year"
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-[180px]">
          <div className="flex items-center justify-between text-xs font-mono-archival text-[#4A4E54] mb-1">
            <span>1969</span>
            <span className="font-semibold text-[#16181A]">
              {selectedYear === null
                ? "Showing All Years (1969–2015)"
                : `Up to ${selectedYear} (${visibleNodes.length} active)`}
            </span>
            <span>2015</span>
          </div>
          <label htmlFor="atlas-year-slider" className="sr-only">
            Filter map by maximum year
          </label>
          <input
            id="atlas-year-slider"
            type="range"
            min={minYear}
            max={maxYear}
            value={selectedYear ?? maxYear}
            onChange={(e) => {
              const y = Number.parseInt(e.target.value, 10);
              setSelectedYear(y);
              syncUrlState(y, activeNode?.id ?? "");
            }}
            className="w-full accent-[#0F766E] cursor-pointer"
          />
        </div>

        <button
          type="button"
          onClick={() => stepYear(1)}
          aria-label="Next year"
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Map + Details Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-lg border border-[#2A2D32] bg-[#121315] p-3 overflow-hidden">
          <svg
            viewBox="0 0 1000 500"
            role="img"
            aria-label="World map showing verified geographic origins of internet milestones and lost websites"
            className="w-full h-auto block"
          >
            {/* Latitude / Longitude Graticule */}
            <g stroke="#22252A" strokeWidth="1">
              {[100, 200, 250, 300, 400].map((y) => (
                <line key={`lat-${y}`} x1="0" y1={y} x2="1000" y2={y} />
              ))}
              {[200, 400, 500, 600, 800].map((x) => (
                <line key={`lng-${x}`} x1={x} y1="0" x2={x} y2="500" />
              ))}
            </g>

            {/* Simplified Continental Outlines */}
            <g fill="#1E2126" stroke="#343942" strokeWidth="1.2">
              {CONTINENT_PATHS.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>

            {/* Historical Origin Nodes */}
            {visibleNodes.map((node) => {
              const { x, y } = projectCoords(node.origin.lat, node.origin.lng);
              const isSelected = activeNode?.id === node.id;
              return (
                <g key={node.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 11 : 6.5}
                    fill={
                      isSelected
                        ? "#FACC15"
                        : node.kind === "infrastructure"
                        ? "#38BDF8"
                        : "#2DD4BF"
                    }
                    fillOpacity={isSelected ? 0.95 : 0.85}
                    stroke="#121315"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => handleSelectNode(node)}
                  />
                  {isSelected && (
                    <circle
                      cx={x}
                      cy={y}
                      r={17}
                      fill="none"
                      stroke="#FACC15"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-mono-archival text-stone-400">
            <span className="inline-flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                Infrastructure
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
                Lost Website
              </span>
            </span>
            <span>Equirectangular · Public Domain Geometry</span>
          </div>
        </div>

        {/* Selected Node Details & Accessible Origin List */}
        <div className="lg:col-span-4 space-y-4">
          {activeNode ? (
            <div className="rounded-lg border border-[#DEDAD0] bg-[#FAF9F6] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono-archival text-[11px] text-[#0F766E] font-semibold">
                <span>
                  {activeNode.year}
                  {activeNode.endYear ? `–${activeNode.endYear}` : "–Present"}
                </span>
                <span className="rounded bg-white border border-[#DEDAD0] px-1.5 py-0.5 text-[10px] text-[#4A4E54]">
                  {activeNode.origin.precision}
                </span>
              </div>

              <h3 className="font-serif-display text-xl font-semibold text-[#16181A]">
                {activeNode.title}
              </h3>

              <p className="inline-flex items-center gap-1 font-mono-archival text-xs text-[#4A4E54]">
                <MapPin className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                {activeNode.origin.city}
                {activeNode.origin.region ? `, ${activeNode.origin.region}` : ""} (
                {activeNode.origin.countryCode})
              </p>

              <p className="text-xs text-[#4A4E54] leading-relaxed">
                {activeNode.summary}
              </p>

              <div className="pt-2 border-t border-[#DEDAD0] flex flex-col gap-2">
                <Link
                  href={activeNode.routeHref}
                  className="min-h-[40px] inline-flex items-center justify-center rounded-md bg-[#16181A] px-3 text-xs font-mono-archival font-medium text-white hover:bg-[#0F766E]"
                >
                  Open Museum Exhibit →
                </Link>
                <a
                  href={activeNode.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 text-[11px] font-mono-archival text-[#0F766E] hover:underline"
                >
                  {activeNode.sourceLabel}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-[#DEDAD0] bg-[#FAF9F6] p-4 text-xs text-[#4A4E54]">
              No atlas nodes match the current era/year filter.
            </div>
          )}

          {/* Accessible keyboard-navigable node list (WCAG 2.2 AA) */}
          <div className="max-h-56 overflow-y-auto rounded-lg border border-[#DEDAD0] bg-white divide-y divide-[#F0EDE6]">
            {visibleNodes.map((node) => {
              const isSelected = activeNode?.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node)}
                  className={`w-full text-left px-3 py-2.5 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-[#F0FDFA] text-[#0F766E] font-semibold"
                      : "text-[#16181A] hover:bg-[#FAF9F6]"
                  }`}
                >
                  <span className="truncate">{node.title}</span>
                  <span className="font-mono-archival text-[11px] shrink-0 text-[#4A4E54]">
                    {node.origin.city} · {node.year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
