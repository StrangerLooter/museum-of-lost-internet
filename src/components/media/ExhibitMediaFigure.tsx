"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, ImageOff } from "lucide-react";
import type { MediaAssetClass, VerifiedMediaAsset } from "@/lib/data/media";

const CLASS_LABEL: Record<MediaAssetClass, string> = {
  ORIGINAL_HISTORICAL_CAPTURE: "Original Historical Capture",
  HISTORICAL_PHOTOGRAPH: "Historical Photograph",
  HISTORICAL_DOCUMENT: "Historical Document",
  MODERN_HARDWARE_PHOTO: "Modern Hardware Photograph",
  MODERN_RECONSTRUCTION: "Modern Reconstruction",
  AI_GENERATED_ILLUSTRATION: "AI-Generated Illustration",
  EDITORIAL_GRAPHIC: "Editorial Graphic",
};

export function ExhibitMediaFigure({
  asset,
  priority = false,
  compact = false,
}: {
  asset: VerifiedMediaAsset;
  priority?: boolean;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!asset.publicUrl || failed) {
    return (
      <div className="rounded-lg border border-[#DEDAD0] bg-[#FAF8F4] p-4 text-xs text-[#4A4E54] flex items-center gap-2">
        <ImageOff className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Visual record unavailable ({asset.originalFilename}).</span>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-[#DEDAD0] bg-white">
      <div
        className={`relative flex items-center justify-center bg-[#F7F5F0] p-3 ${
          compact ? "h-36" : "min-h-[220px] max-h-[380px]"
        }`}
      >
        <Image
          src={asset.publicUrl}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          priority={priority}
          sizes={compact ? "(max-width: 768px) 100vw, 360px" : "(max-width: 1024px) 100vw, 760px"}
          onError={() => setFailed(true)}
          className={`w-auto object-contain ${
            compact ? "max-h-28" : "max-h-[340px]"
          }`}
        />
      </div>

      {!compact && (
        <figcaption className="border-t border-[#F0EDE6] bg-[#FAF8F4] px-4 py-3 text-xs space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival text-[11px]">
            <span className="font-semibold text-[#0F766E]">
              {CLASS_LABEL[asset.assetClass]} · {asset.dateLabel}
            </span>
            <span className="rounded border border-[#DEDAD0] bg-white px-2 py-0.5 text-[10px] text-[#4A4E54]">
              {asset.license}
            </span>
          </div>
          <p className="text-[#16181A] leading-relaxed">{asset.caption}</p>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival text-[10px] text-[#4A4E54]">
            <span>Attribution: {asset.attribution}</span>
            <a
              href={asset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
            >
              Commons Provenance
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </figcaption>
      )}
    </figure>
  );
}
