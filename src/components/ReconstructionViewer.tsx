"use client";

import React, { useState } from "react";
import { AlertTriangle, ExternalLink, Shield } from "lucide-react";
import type { ReconstructionEntry } from "@/lib/data/reconstructions";

export function ReconstructionViewer({ entry }: { entry: ReconstructionEntry }) {
  const [viewMode, setViewMode] = useState<"split" | "sandbox">("split");
  const sandboxOrigin = process.env.NEXT_PUBLIC_SANDBOX_ORIGIN?.replace(/\/$/, "");
  const crossOriginSrc = sandboxOrigin
    ? `${sandboxOrigin}/reconstructions/${entry.slug}/index.html`
    : undefined;

  return (
    <div className="space-y-6">
      {/* Persistent Epistemic Warning */}
      <div
        role="note"
        className="rounded-lg border border-amber-400 bg-amber-50 p-4 text-amber-950 flex items-start gap-3"
      >
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm space-y-1">
          <p className="font-semibold">
            AI-Assisted Reconstruction (Speculative) — v{entry.version}
          </p>
          <p>
            This is a recreated experience, <strong>not</strong> an original
            historical capture. Speculative elements: {entry.speculativeElements}
          </p>
        </div>
      </div>

      {/* View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-md border border-[#DEDAD0] bg-white p-1" role="tablist" aria-label="Comparison mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "split"}
            onClick={() => setViewMode("split")}
            className={`min-h-[36px] px-3 rounded text-xs font-mono-archival font-medium cursor-pointer ${
              viewMode === "split" ? "bg-[#16181A] text-white" : "text-[#4A4E54]"
            }`}
          >
            Side-by-Side Comparison
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "sandbox"}
            onClick={() => setViewMode("sandbox")}
            className={`min-h-[36px] px-3 rounded text-xs font-mono-archival font-medium cursor-pointer ${
              viewMode === "sandbox" ? "bg-[#16181A] text-white" : "text-[#4A4E54]"
            }`}
          >
            Full Sandboxed Preview
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono-archival text-xs text-[#0F766E]">
          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
          sandbox=&quot;allow-scripts&quot; (no allow-same-origin)
        </span>
      </div>

      <div
        className={`grid gap-6 ${
          viewMode === "split" ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
        }`}
      >
        {viewMode === "split" && (
          <div className="lg:col-span-4 rounded-xl border border-[#DEDAD0] bg-white p-5 space-y-4">
            <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
              Original Historical Reference
            </span>
            <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
              {entry.websiteName} ({entry.sourceCaptureDate})
            </h2>
            <p className="text-xs text-[#4A4E54] leading-relaxed">
              {entry.methodologyNotes}
            </p>
            <div className="pt-3 border-t border-[#F0EDE6] text-xs space-y-2">
              <p className="font-mono-archival text-[#4A4E54]">
                Method: {entry.aiModelUsed}
              </p>
              <a
                href={entry.sourceCaptureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
              >
                Open Original Wayback Snapshot
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        <div
          className={`${
            viewMode === "split" ? "lg:col-span-8" : ""
          } overflow-hidden rounded-xl border border-stone-800 bg-[#0E1012]`}
        >
          <div className="flex items-center justify-between border-b border-stone-800 px-4 py-2 text-xs font-mono-archival text-stone-300">
            <span>Sandboxed Reconstruction Frame</span>
            <span>{crossOriginSrc ? "Cross-Origin Sandbox" : "Local srcDoc Sandbox"}</span>
          </div>
          <iframe
            title={`Sandboxed reconstruction of ${entry.title}`}
            src={crossOriginSrc}
            srcDoc={crossOriginSrc ? undefined : entry.reconstructedHtml}
            sandbox="allow-scripts"
            className="h-[460px] w-full bg-white"
          />
        </div>
      </div>
    </div>
  );
}
