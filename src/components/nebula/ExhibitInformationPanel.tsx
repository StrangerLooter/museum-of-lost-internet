"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { EpistemicBadge, PreservationBadge } from "@/components/EpistemicBadge";
import type { UniverseExhibit } from "@/lib/nebula/types";

interface ExhibitInformationPanelProps {
  exhibit: UniverseExhibit | null;
  onClose: () => void;
}

export function ExhibitInformationPanel({
  exhibit,
  onClose,
}: ExhibitInformationPanelProps) {
  if (!exhibit) {
    return (
      <aside
        aria-label="Exhibit details"
        className="rounded-xl border border-stone-800 bg-[#0E1012] p-5 text-stone-300 flex flex-col justify-between"
      >
        <div>
          <p className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF]">
            Inspector Ready
          </p>
          <h3 className="mt-2 font-serif-display text-xl font-semibold text-white">
            Select an Era or Exhibit
          </h3>
          <p className="mt-2 text-xs text-stone-400 leading-relaxed">
            Click or tap any floating exhibit frame in the 3D Universe—or select
            an item from the accessible directory—to inspect its verified
            dates, preservation status, and Wayback Machine captures.
          </p>
        </div>
        <p className="mt-6 pt-4 border-t border-stone-800 font-mono-archival text-[11px] text-stone-400">
          Keyboard: Tab to navigate · Enter to select · Esc to clear
        </p>
      </aside>
    );
  }

  const primaryCapture = exhibit.captures.find((c) => c.isPrimary) ?? exhibit.captures[0];

  return (
    <aside
      aria-label={`Details for ${exhibit.name}`}
      className="rounded-xl border border-stone-700 bg-[#0E1012] p-5 text-[#F5EFE6] flex flex-col justify-between space-y-4"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono-archival text-[11px] uppercase tracking-wider text-[#2DD4BF]">
              {exhibit.eraLabel} · {exhibit.dateLabel}
            </span>
            <h3 className="mt-1 font-serif-display text-2xl font-semibold text-white">
              {exhibit.name}
            </h3>
            <p className="font-mono-archival text-xs text-stone-400">
              {exhibit.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close exhibit inspector"
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md border border-stone-700 text-stone-300 hover:text-white hover:border-stone-500 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {exhibit.preservationStatus && (
            <PreservationBadge status={exhibit.preservationStatus} />
          )}
          <EpistemicBadge type={exhibit.epistemicType} />
        </div>

        {exhibit.originalUrl && (
          <p className="font-mono-archival text-xs text-stone-400 truncate">
            URL: <span className="text-stone-200">{exhibit.originalUrl}</span>
          </p>
        )}

        {exhibit.thumbnailUrl && (
          <div className="overflow-hidden rounded-lg border border-stone-800 bg-[#14171A] p-2">
            <Image
              src={exhibit.thumbnailUrl}
              alt={exhibit.thumbnailAlt ?? exhibit.name}
              width={400}
              height={240}
              className="max-h-36 w-full object-contain"
            />
            {exhibit.thumbnailLicense && (
              <p className="mt-1.5 text-right font-mono-archival text-[10px] text-stone-400">
                Verified Media · {exhibit.thumbnailLicense}
              </p>
            )}
          </div>
        )}

        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          {exhibit.summary}
        </p>

        {exhibit.culturalSignificance && (
          <p className="text-xs text-stone-400 leading-relaxed border-l-2 border-[#0F766E] pl-3">
            {exhibit.culturalSignificance}
          </p>
        )}

        {primaryCapture && (
          <div className="rounded-lg border border-stone-800 bg-stone-900/70 p-3 text-xs">
            <p className="font-mono-archival text-[11px] text-stone-400">
              Primary Wayback Capture ({primaryCapture.displayDate})
            </p>
            <a
              href={primaryCapture.waybackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-medium text-[#2DD4BF] hover:underline"
            >
              Inspect Archived Snapshot
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}

        {exhibit.sources.length > 0 && (
          <div className="text-[11px] text-stone-400">
            <span className="font-mono-archival uppercase text-stone-300">
              Sources:
            </span>{" "}
            {exhibit.sources.map((s) => s.title).join("; ")}
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-stone-800">
        <Link
          href={exhibit.href}
          className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#115E59] transition-colors"
        >
          Open Full Historical Exhibit
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
