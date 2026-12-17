"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Network, RotateCcw, Search } from "lucide-react";
import type {
  GraphNode,
  GraphNodeKind,
  KnowledgeGraphPayload,
} from "@/lib/knowledge-graph/graph-service";

const KIND_STYLE: Record<GraphNodeKind, { fill: string; badge: string; shape: string }> = {
  website: { fill: "#2DD4BF", badge: "W", shape: "Circle" },
  artifact: { fill: "#FBBF24", badge: "A", shape: "Diamond" },
  community: { fill: "#38BDF8", badge: "C", shape: "Hex" },
  era: { fill: "#A78BFA", badge: "E", shape: "Square" },
  event: { fill: "#FB7185", badge: "M", shape: "Triangle" },
};

export function KnowledgeGraphExplorer({
  initialGraph,
}: {
  initialGraph: KnowledgeGraphPayload;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialGraph.nodes[0]?.slug ?? ""
  );
  const [relFilter, setRelFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredEdges = useMemo(() => {
    if (relFilter === "all") return initialGraph.edges;
    return initialGraph.edges.filter((e) => e.relationshipType === relFilter);
  }, [initialGraph.edges, relFilter]);

  const filteredNodes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return initialGraph.nodes.filter((n) =>
      q ? n.label.toLowerCase().includes(q) || n.kind.includes(q) : true
    );
  }, [initialGraph.nodes, searchTerm]);

  const nodeBySlug = useMemo(
    () => new Map<string, GraphNode>(initialGraph.nodes.map((n) => [n.slug, n])),
    [initialGraph.nodes]
  );

  const selectedNode = nodeBySlug.get(selectedSlug) ?? initialGraph.nodes[0];
  const connectedEdges = useMemo(() => {
    if (!selectedNode) return [];
    return filteredEdges.filter(
      (e) => e.fromSlug === selectedNode.slug || e.toSlug === selectedNode.slug
    );
  }, [filteredEdges, selectedNode]);

  return (
    <div className="space-y-6">
      {/* Controls & Legend */}
      <div className="rounded-xl border border-stone-800 bg-[#0E1012] p-4 sm:p-5 text-[#F5EFE6] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" aria-hidden="true" />
            <label htmlFor="graph-node-search" className="sr-only">
              Filter graph nodes
            </label>
            <input
              id="graph-node-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter nodes (GeoCities, Flash, Friendster...)"
              className="w-full min-h-[40px] rounded-md border border-stone-700 bg-stone-900 pl-9 pr-3 text-xs text-white placeholder:text-stone-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="graph-rel-filter" className="sr-only">
              Filter by relationship type
            </label>
            <select
              id="graph-rel-filter"
              value={relFilter}
              onChange={(e) => setRelFilter(e.target.value)}
              className="min-h-[40px] rounded-md border border-stone-700 bg-stone-900 px-3 text-xs font-mono-archival text-stone-200"
            >
              <option value="all">
                All Relationships ({initialGraph.edges.length})
              </option>
              {initialGraph.relationshipTypes.map((rt) => (
                <option key={rt} value={rt}>
                  {rt.replace(/_/g, " ")}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setRelFilter("all");
                setSearchTerm("");
                setSelectedSlug(initialGraph.nodes[0]?.slug ?? "");
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-md border border-stone-700 bg-stone-900 px-3 text-xs font-mono-archival text-stone-200 hover:border-[#2DD4BF] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Multi-cue Legend (Color + Letter Badge) */}
        <div className="flex flex-wrap items-center gap-4 border-t border-stone-800 pt-3 text-[11px] font-mono-archival text-stone-300">
          {(Object.entries(KIND_STYLE) as [GraphNodeKind, typeof KIND_STYLE.website][]).map(
            ([kind, style]) => (
              <span key={kind} className="inline-flex items-center gap-1.5 capitalize">
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-[#0E1012]"
                  style={{ backgroundColor: style.fill }}
                >
                  {style.badge}
                </span>
                {kind}
              </span>
            )
          )}
          <span className="ml-auto text-stone-400">
            Bounded: depth {initialGraph.boundedDepth} · max {initialGraph.maxNodes} nodes
          </span>
        </div>
      </div>

      {/* Interactive SVG Graph + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-xl border border-stone-800 bg-[#0E1012] p-3 overflow-hidden">
          <svg
            viewBox="0 0 840 480"
            role="img"
            aria-label="Interactive Historical Knowledge Graph connecting websites, artifacts, communities, and events"
            className="w-full h-auto block"
          >
            {/* Edges */}
            {filteredEdges.map((edge) => {
              const from = nodeBySlug.get(edge.fromSlug);
              const to = nodeBySlug.get(edge.toSlug);
              if (!from || !to) return null;
              const isHighlighted =
                selectedNode &&
                (edge.fromSlug === selectedNode.slug ||
                  edge.toSlug === selectedNode.slug);
              return (
                <line
                  key={edge.id}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isHighlighted ? "#2DD4BF" : "#374151"}
                  strokeWidth={isHighlighted ? 2.2 : 1.1}
                  strokeOpacity={isHighlighted ? 0.95 : 0.55}
                />
              );
            })}

            {/* Nodes */}
            {filteredNodes.map((node) => {
              const style = KIND_STYLE[node.kind];
              const isSelected = selectedNode?.slug === node.slug;
              return (
                <g
                  key={node.slug}
                  className="cursor-pointer"
                  onClick={() => setSelectedSlug(node.slug)}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 18 : 13}
                    fill={style.fill}
                    stroke={isSelected ? "#FFFFFF" : "#0E1012"}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="#0E1012"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {style.badge}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 28}
                    textAnchor="middle"
                    fill={isSelected ? "#FFFFFF" : "#D1D5DB"}
                    fontSize="10"
                  >
                    {node.label.length > 18
                      ? `${node.label.slice(0, 17)}…`
                      : node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible Inspector & Mobile-Friendly Node Directory */}
        <aside className="lg:col-span-4 space-y-4">
          {selectedNode && (
            <div className="rounded-xl border border-[#DEDAD0] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between font-mono-archival text-xs">
                <span className="uppercase font-semibold text-[#0F766E]">
                  {selectedNode.kind}
                </span>
                <span className="text-[#4A4E54]">{selectedNode.periodLabel}</span>
              </div>
              <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
                {selectedNode.label}
              </h2>

              <Link
                href={selectedNode.href}
                className="min-h-[40px] w-full inline-flex items-center justify-center rounded-md bg-[#16181A] px-4 text-xs font-mono-archival font-medium text-white hover:bg-[#0F766E]"
              >
                Open Full Exhibit →
              </Link>

              <div className="pt-3 border-t border-[#F0EDE6] space-y-2.5">
                <p className="font-mono-archival text-[11px] uppercase tracking-wider font-semibold text-[#4A4E54] flex items-center gap-1.5">
                  <Network className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                  Verified Connections ({connectedEdges.length})
                </p>

                {connectedEdges.length === 0 ? (
                  <p className="text-xs text-[#4A4E54]">
                    No relationships match the active filter.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-56 overflow-y-auto">
                    {connectedEdges.map((edge) => {
                      const otherSlug =
                        edge.fromSlug === selectedNode.slug
                          ? edge.toSlug
                          : edge.fromSlug;
                      const other = nodeBySlug.get(otherSlug);
                      return (
                        <li
                          key={edge.id}
                          className="rounded border border-[#DEDAD0] bg-[#FAF8F4] p-2.5 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 font-mono-archival text-[10px]">
                            <span className="font-semibold text-[#0F766E]">
                              {edge.relationshipType.replace(/_/g, " ")}
                            </span>
                            {other && (
                              <button
                                type="button"
                                onClick={() => setSelectedSlug(other.slug)}
                                className="underline text-[#16181A] hover:text-[#0F766E] cursor-pointer"
                              >
                                Focus {other.label}
                              </button>
                            )}
                          </div>
                          <p className="text-[#4A4E54]">{edge.evidenceSummary}</p>
                          <a
                            href={edge.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-archival text-[10px] text-[#0F766E] hover:underline"
                          >
                            Verify Source
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Accessible Keyboard List Fallback */}
          <div className="rounded-xl border border-[#DEDAD0] bg-white overflow-hidden">
            <div className="border-b border-[#F0EDE6] bg-[#FAF8F4] px-4 py-2.5 font-mono-archival text-[11px] font-semibold text-[#4A4E54]">
              Accessible Node Index ({filteredNodes.length})
            </div>
            <div className="max-h-52 overflow-y-auto divide-y divide-[#F0EDE6]">
              {filteredNodes.map((node) => (
                <button
                  key={node.slug}
                  type="button"
                  onClick={() => setSelectedSlug(node.slug)}
                  className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                    selectedNode?.slug === node.slug
                      ? "bg-[#F0FDFA] text-[#0F766E] font-semibold"
                      : "text-[#16181A] hover:bg-[#FAF8F4]"
                  }`}
                >
                  <span className="truncate">{node.label}</span>
                  <span className="font-mono-archival text-[10px] uppercase text-[#4A4E54] shrink-0">
                    {node.kind}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
