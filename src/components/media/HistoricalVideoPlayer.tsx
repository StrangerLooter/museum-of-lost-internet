"use client";

import React from "react";
import { ExternalLink, Film } from "lucide-react";

export interface HistoricalVideoProps {
  title: string;
  srcMp4?: string;
  srcWebm?: string;
  posterUrl?: string;
  captionsVttUrl?: string;
  dateLabel: string;
  license: string;
  attribution: string;
  sourceUrl: string;
}

export function HistoricalVideoPlayer({
  title,
  srcMp4,
  srcWebm,
  posterUrl,
  captionsVttUrl,
  dateLabel,
  license,
  attribution,
  sourceUrl,
}: HistoricalVideoProps) {
  if (!srcMp4 && !srcWebm) {
    return (
      <div className="rounded-lg border border-[#DEDAD0] bg-[#FAF8F4] p-4 text-xs text-[#4A4E54] flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2">
          <Film className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
          External archival video reference: {title}
        </span>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono-archival text-[#0F766E] hover:underline"
        >
          Open Archive
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-[#DEDAD0] bg-white">
      <div className="aspect-video w-full bg-[#0E1012]">
        <video
          controls
          preload="metadata"
          playsInline
          autoPlay={false}
          poster={posterUrl}
          aria-label={title}
          className="h-full w-full object-contain"
        >
          {srcWebm && <source src={srcWebm} type="video/webm" />}
          {srcMp4 && <source src={srcMp4} type="video/mp4" />}
          {captionsVttUrl && (
            <track
              kind="captions"
              src={captionsVttUrl}
              srcLang="en"
              label="English captions"
              default
            />
          )}
          Your browser does not support HTML5 archival video playback.
        </video>
      </div>
      <figcaption className="border-t border-[#F0EDE6] bg-[#FAF8F4] px-4 py-3 text-xs space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival text-[11px]">
          <span className="font-semibold text-[#0F766E]">{dateLabel}</span>
          <span className="rounded border border-[#DEDAD0] bg-white px-2 py-0.5 text-[10px] text-[#4A4E54]">
            {license}
          </span>
        </div>
        <p className="font-medium text-[#16181A]">{title}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival text-[10px] text-[#4A4E54]">
          <span>Attribution: {attribution}</span>
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
          >
            Source Record
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
