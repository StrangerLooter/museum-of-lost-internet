"use client";

import React from "react";
import Link from "next/link";
import type {
  UniverseEraNode,
  UniverseEventItem,
  UniverseExhibit,
} from "@/lib/nebula/types";

interface TimelineModeProps {
  eraNodes: UniverseEraNode[];
  exhibits: UniverseExhibit[];
  events: UniverseEventItem[];
  selectedExhibitId: string | null;
  onSelectExhibit: (exhibit: UniverseExhibit) => void;
}

export function TimelineMode({
  eraNodes,
  exhibits,
  events,
  selectedExhibitId,
  onSelectExhibit,
}: TimelineModeProps) {
  return (
    <div className="space-y-6 rounded-xl border border-stone-800 bg-[#0E1012] p-5 text-[#F5EFE6] max-h-[540px] overflow-y-auto">
      <div className="flex items-center justify-between border-b border-stone-800 pb-3">
        <div>
          <span className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF]">
            Chronological 2D Progression
          </span>
          <h3 className="font-serif-display text-xl font-semibold text-white">
            Internet Evolution Timeline
          </h3>
        </div>
        <span className="font-mono-archival text-xs text-stone-400">
          {exhibits.length} Exhibits · {events.length} Milestones
        </span>
      </div>

      <div className="space-y-6">
        {eraNodes.map((node) => {
          const eraExhibits = exhibits.filter((e) => e.eraSlug === node.era.slug);
          const eraEvents = events.filter((ev) => ev.eraSlug === node.era.slug);

          return (
            <section
              key={node.era.id}
              className="border-l-2 pl-4 space-y-3"
              style={{ borderColor: node.color }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className="font-mono-archival text-xs font-semibold"
                    style={{ color: node.color }}
                  >
                    {node.era.periodLabel}
                  </span>
                  <h4 className="font-serif-display text-lg font-semibold text-white">
                    {node.era.title}
                  </h4>
                </div>
                <Link
                  href={`/eras/${node.era.slug}`}
                  className="font-mono-archival text-xs text-stone-300 hover:text-white underline"
                >
                  Open Era Wing →
                </Link>
              </div>

              {eraEvents.length > 0 && (
                <ul className="space-y-1.5 text-xs text-stone-300">
                  {eraEvents.map((ev) => (
                    <li key={ev.id}>
                      <span className="font-mono-archival text-[#2DD4BF] mr-2">
                        {ev.eventDate}
                      </span>
                      <strong className="text-white">{ev.title}</strong> —{" "}
                      {ev.description}
                    </li>
                  ))}
                </ul>
              )}

              {eraExhibits.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {eraExhibits.map((ex) => {
                    const active = ex.id === selectedExhibitId;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onSelectExhibit(ex)}
                        className={`min-h-[36px] rounded-md border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#2DD4BF] bg-[#0F766E] text-white"
                            : "border-stone-700 bg-stone-900 text-stone-200 hover:border-stone-500"
                        }`}
                      >
                        {ex.name}{" "}
                        <span className="font-mono-archival text-[10px] opacity-80">
                          ({ex.dateLabel})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
