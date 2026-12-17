"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import type { VerifiedMediaAsset } from "@/lib/data/media";
import { ExhibitMediaFigure } from "./ExhibitMediaFigure";

export function HistoricalGallery({
  assets,
  exhibitName,
  emptyNotice,
}: {
  assets: VerifiedMediaAsset[];
  exhibitName: string;
  emptyNotice?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = activeIndex < assets.length ? activeIndex : 0;
  const activeAsset = assets[safeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight" && assets.length > 1) {
        setActiveIndex((prev) => (prev + 1) % assets.length);
      } else if (e.key === "ArrowLeft" && assets.length > 1) {
        setActiveIndex((prev) => (prev - 1 + assets.length) % assets.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, assets.length]);

  if (assets.length === 0) {
    return (
      <div className="rounded-lg border border-[#DEDAD0] bg-[#FAF8F4] p-4 text-xs text-[#4A4E54]">
        {emptyNotice ??
          `No permissively licensed local visual capture is currently published for ${exhibitName}. Use the verified archival citations below to inspect historical snapshots.`}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <ExhibitMediaFigure asset={activeAsset} priority />
        {activeAsset.publicUrl && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom full resolution: ${activeAsset.caption}`}
            className="absolute top-3 right-3 min-h-[36px] inline-flex items-center gap-1.5 rounded-md border border-[#DEDAD0] bg-white/95 px-2.5 text-xs font-mono-archival font-medium text-[#16181A] shadow-xs hover:border-[#0D9488] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            Zoom
          </button>
        )}
      </div>

      {assets.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select historical visual record">
            {assets.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[44px] rounded-md border px-3 py-1.5 text-left font-mono-archival text-xs transition-colors cursor-pointer ${
                  idx === safeIndex
                    ? "border-[#0D9488] bg-[#F0FDFA] text-[#0F766E] font-semibold"
                    : "border-[#DEDAD0] bg-white text-[#4A4E54] hover:border-[#16181A]/50"
                }`}
              >
                0{idx + 1} · {item.dateLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + assets.length) % assets.length)
              }
              aria-label="Previous image"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % assets.length)}
              aria-label="Next image"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Accessible Fullscreen Lightbox */}
      {lightboxOpen && activeAsset.publicUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-resolution viewer: ${activeAsset.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
        >
          <div className="relative max-h-full w-full max-w-4xl overflow-auto rounded-xl border border-stone-700 bg-[#0E1012] p-4 sm:p-6 text-[#F5EFE6] space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-archival text-xs text-[#2DD4BF]">
                {activeAsset.dateLabel} · {activeAsset.width}×{activeAsset.height}px · {activeAsset.license}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-resolution viewer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-stone-700 bg-stone-900 text-white hover:border-[#2DD4BF] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-center rounded-lg bg-[#16181A] p-4">
              <Image
                src={activeAsset.publicUrl}
                alt={activeAsset.alt}
                width={activeAsset.width}
                height={activeAsset.height}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-300">
              <p>{activeAsset.caption}</p>
              <a
                href={activeAsset.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-archival text-[#2DD4BF] hover:underline"
              >
                Source Record
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
