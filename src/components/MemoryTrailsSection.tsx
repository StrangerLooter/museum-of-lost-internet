"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock, Compass, ExternalLink, MapPin } from "lucide-react";
import type { MemoryTrail, MemoryTrailStop } from "@/lib/domain/types";

const STORAGE_KEY = "museum_trail_visited_stops_v1";
const TRAIL_EVENT = "museum:trail-storage";

function subscribeTrailStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(TRAIL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(TRAIL_EVENT, callback);
  };
}

function getTrailSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function getTrailServerSnapshot(): string {
  return "{}";
}

function stopHref(stop: MemoryTrailStop): string {
  switch (stop.entityType) {
    case "website":
      return `/archive/${stop.slug}`;
    case "artifact":
      return `/artifacts/${stop.slug}`;
    case "community":
      return `/communities/${stop.slug}`;
    case "event":
      return `/timeline#${stop.slug}`;
  }
}

export function MemoryTrailsSection({ trails }: { trails: MemoryTrail[] }) {
  const rawVisited = useSyncExternalStore(
    subscribeTrailStorage,
    getTrailSnapshot,
    getTrailServerSnapshot
  );

  let visited: Record<string, boolean> = {};
  try {
    const parsed = JSON.parse(rawVisited) as Record<string, boolean>;
    if (parsed && typeof parsed === "object") {
      visited = parsed;
    }
  } catch {
    visited = {};
  }

  const toggleStop = (key: string) => {
    const next = { ...visited, [key]: !visited[key] };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(TRAIL_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <section aria-labelledby="memory-trails-heading" className="mt-12 space-y-8">
      <div className="border-b border-[#DEDAD0] pb-4">
        <div className="flex items-center gap-2 font-mono-archival text-xs text-[#0F766E] font-semibold">
          <Compass className="h-4 w-4" aria-hidden="true" />
          Curated Memory Trails
        </div>
        <h2
          id="memory-trails-heading"
          className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]"
        >
          Geographic &amp; Chronological Journeys
        </h2>
        <p className="mt-1.5 text-sm text-[#4A4E54] max-w-2xl">
          Follow step-by-step historical trails linking physical origins, early
          platforms, and digital artifacts. Mark stops as visited to track your
          expedition.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {trails.map((trail) => {
          const completedCount = trail.stops.filter(
            (s) => visited[`${trail.id}:${s.order}`]
          ).length;

          return (
            <article
              key={trail.id}
              className="rounded-xl border border-[#DEDAD0] bg-white p-5 sm:p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F0EDE6] pb-4">
                <div>
                  <span className="font-mono-archival text-[11px] uppercase tracking-wider text-[#0F766E] font-semibold">
                    {trail.theme}
                  </span>
                  <h3 className="mt-1 font-serif-display text-xl sm:text-2xl font-semibold text-[#16181A]">
                    {trail.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4E54]">{trail.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs text-[#4A4E54]">
                  <span className="inline-flex items-center gap-1 rounded bg-[#F7F5F0] border border-[#DEDAD0] px-2.5 py-1">
                    <Clock className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    ~{trail.estimatedMinutes} min
                  </span>
                  <span className="rounded bg-[#F7F5F0] border border-[#DEDAD0] px-2.5 py-1 font-semibold text-[#16181A]">
                    {completedCount} / {trail.stops.length} stops
                  </span>
                </div>
              </div>

              <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {trail.stops.map((stop) => {
                  const key = `${trail.id}:${stop.order}`;
                  const isDone = Boolean(visited[key]);
                  return (
                    <li
                      key={key}
                      className={`flex flex-col justify-between rounded-lg border p-4 transition-colors ${
                        isDone
                          ? "border-[#0D9488] bg-[#F0FDFA]"
                          : "border-[#DEDAD0] bg-[#FAF9F6]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                            Stop 0{stop.order} · {stop.year}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleStop(key)}
                            aria-pressed={isDone}
                            aria-label={
                              isDone
                                ? `Mark ${stop.title} as unvisited`
                                : `Mark ${stop.title} as visited`
                            }
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md text-[#0F766E] hover:bg-white cursor-pointer"
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <Circle className="h-5 w-5 text-[#6B7280]" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        <h4 className="mt-1 font-serif-display text-base font-semibold text-[#16181A]">
                          {stop.title}
                        </h4>
                        <p className="mt-1 inline-flex items-center gap-1 font-mono-archival text-[11px] text-[#4A4E54]">
                          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {stop.locationLabel}
                        </p>
                        <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed">
                          {stop.caption}
                        </p>
                      </div>

                      <Link
                        href={stopHref(stop)}
                        className="mt-4 min-h-[40px] inline-flex items-center justify-between rounded-md border border-[#DEDAD0] bg-white px-3 text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0D9488] hover:text-[#0F766E]"
                      >
                        <span>Inspect Exhibit</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>

              {trail.sources[0]?.url && (
                <div className="mt-4 pt-3 border-t border-[#F0EDE6] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-archival text-[#4A4E54]">
                  <span>Primary Reference: {trail.sources[0].title}</span>
                  <a
                    href={trail.sources[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
                  >
                    {trail.sources[0].authorOrPublisher}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
