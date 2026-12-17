"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Download, ExternalLink, FileText } from "lucide-react";
import type { DigitalArtifact } from "@/lib/domain/types";
import { EpistemicBadge } from "./EpistemicBadge";
import { getPrimaryMediaForExhibit } from "@/lib/data/media";

interface ArtifactAssemblageProps {
  artifact: DigitalArtifact;
  relatedArtifacts: DigitalArtifact[];
}

export function ArtifactAssemblage({
  artifact,
  relatedArtifacts,
}: ArtifactAssemblageProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadDossier = () => {
    const dossier = {
      id: artifact.id,
      slug: artifact.slug,
      title: artifact.title,
      artifactType: artifact.artifactType,
      createdYear: artifact.createdYear,
      dimensions: artifact.dimensions,
      mimeType: artifact.mimeType,
      description: artifact.description,
      historicalContext: artifact.historicalContext,
      attribution: artifact.attribution,
      epistemicType: artifact.epistemicType,
      sources: artifact.sources,
      exportedFrom: "The Museum of Lost Internet",
    };

    const blob = new Blob([JSON.stringify(dossier, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${artifact.slug}-archival-record.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#121315] text-[#F5EFE6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Top Archival Breadcrumb & Index Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="font-mono-archival text-xs text-stone-400"
          >
            <Link href="/archive" className="hover:text-white">
              Archive
            </Link>{" "}
            /{" "}
            <Link href="/artifacts" className="hover:text-white">
              Artifacts
            </Link>{" "}
            / <span className="text-stone-200">{artifact.slug}</span>
          </nav>

          <div className="text-right font-mono-archival text-xs text-stone-400">
            <span className="block text-stone-200">Archive Assemblage</span>
            <span>c. {artifact.createdYear} · {artifact.mimeType}</span>
          </div>
        </div>

        {/* Large Serif Exhibit Title */}
        <header className="mt-6">
          <div className="mb-3">
            <EpistemicBadge type={artifact.epistemicType} />
          </div>
          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F5EFE6]">
            {artifact.title}
          </h1>
        </header>

        {/* Two-Column Monospaced Historical Introduction */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 font-mono-archival text-xs sm:text-[13px] leading-relaxed text-stone-300 max-w-4xl">
          <p>{artifact.description}</p>
          <p>{artifact.historicalContext}</p>
        </div>

        {/* Asymmetric Archival Assemblage */}
        <div className="relative mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Overlapping Archival Dossier Slips */}
          <div className="lg:col-span-3 space-y-4 lg:-mr-6 z-10">
            {/* Blue Library Slip */}
            <div className="rounded-md border border-sky-300/40 bg-[#CFE2F3] p-4 text-[#14202A] shadow-lg lg:-rotate-3">
              <div className="border-b border-[#14202A]/20 pb-2 text-center font-mono-archival text-[11px] font-bold uppercase tracking-wider">
                Archival Specimen Record
              </div>
              <dl className="mt-3 space-y-1.5 font-mono-archival text-[11px]">
                <div className="flex justify-between gap-2">
                  <dt className="opacity-70">ID:</dt>
                  <dd className="font-semibold">{artifact.id}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="opacity-70">FORMAT:</dt>
                  <dd className="font-semibold">{artifact.mimeType}</dd>
                </div>
                {artifact.dimensions && (
                  <div className="flex justify-between gap-2">
                    <dt className="opacity-70">SIZE:</dt>
                    <dd className="font-semibold">{artifact.dimensions}</dd>
                  </div>
                )}
                <div className="pt-1 border-t border-[#14202A]/15">
                  <dt className="opacity-70">ATTRIBUTION:</dt>
                  <dd className="font-semibold">{artifact.attribution}</dd>
                </div>
              </dl>
            </div>

            {/* Manila Folder Provenance Card */}
            <div className="rounded-md border border-amber-200/40 bg-[#EAE2C8] p-4 text-[#16181A] shadow-lg lg:rotate-2">
              <div className="flex items-center gap-1.5 font-mono-archival text-[10px] font-bold uppercase tracking-wider text-stone-700">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                FIG. 01 · Verified Sources
              </div>
              <ul className="mt-2 space-y-2 font-mono-archival text-[11px]">
                {artifact.sources.map((src) => (
                  <li key={src.id} className="leading-snug">
                    <span className="font-semibold block">{src.title}</span>
                    <span className="text-stone-700">{src.authorOrPublisher}</span>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[#115E59] underline font-semibold"
                      >
                        Verify Capture
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center Large Framed Specimen */}
          <div className="lg:col-span-6 z-20">
            {(() => {
              const verifiedMedia = getPrimaryMediaForExhibit("artifact", artifact.slug);
              return (
                <figure className="rounded-sm border-[10px] border-[#EAE6DC] bg-[#1C1E22] p-6 sm:p-10 shadow-2xl">
                  <div className="aspect-[4/3] w-full rounded border border-stone-700 bg-[#0E1012] p-6 flex flex-col items-center justify-center text-center overflow-hidden">
                    {verifiedMedia?.publicUrl ? (
                      <Image
                        src={verifiedMedia.publicUrl}
                        alt={verifiedMedia.alt}
                        width={verifiedMedia.width}
                        height={verifiedMedia.height}
                        priority
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="max-h-full w-auto object-contain"
                      />
                    ) : (
                      <>
                        <span className="font-mono-archival text-[11px] uppercase tracking-widest text-[#2DD4BF]">
                          Archival Specimen Plate · {artifact.artifactType.replace("_", " ")}
                        </span>
                        <p className="mt-4 font-serif-display text-2xl sm:text-3xl text-white">
                          {artifact.title}
                        </p>
                        <p className="mt-2 font-mono-archival text-xs text-stone-400">
                          {artifact.dimensions ?? artifact.mimeType} · c. {artifact.createdYear}
                        </p>
                        {artifact.websiteName && (
                          <Link
                            href={`/archive/${artifact.websiteSlug}`}
                            className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 rounded border border-stone-700 bg-stone-900 px-4 font-mono-archival text-xs text-[#2DD4BF] hover:border-[#2DD4BF]"
                          >
                            Parent Exhibit: {artifact.websiteName} →
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono-archival text-[11px] text-stone-400">
                    <span>
                      {verifiedMedia
                        ? `${verifiedMedia.license} · ${verifiedMedia.dateLabel}`
                        : `Plate: ${artifact.slug}`}
                    </span>
                    <span>{artifact.editorialStatus}</span>
                  </figcaption>
                </figure>
              );
            })()}
          </div>

          {/* Right Floating Cobalt Metadata Card & Action Buttons */}
          <div className="lg:col-span-3 lg:-ml-4 z-30 space-y-3">
            <div className="rounded-xl bg-[#1D4ED8] p-5 text-white shadow-xl">
              <h2 className="font-serif-display text-xl font-semibold">
                {artifact.title}
              </h2>
              <p className="mt-2 font-mono-archival text-xs leading-relaxed text-blue-100">
                {artifact.description}
              </p>
              <p className="mt-4 font-mono-archival text-xs font-semibold text-blue-200">
                c. {artifact.createdYear}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-4 text-xs font-mono-archival font-bold text-[#16181A] hover:bg-[#EAB308] transition-colors cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download JSON
                  </>
                )}
              </button>

              <Link
                href="/artifacts"
                aria-label="Back to Digital Artifacts Gallery"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {(() => {
              const verifiedMedia = getPrimaryMediaForExhibit("artifact", artifact.slug);
              if (!verifiedMedia?.publicUrl) return null;
              return (
                <a
                  href={verifiedMedia.publicUrl}
                  download={verifiedMedia.originalFilename}
                  className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg border border-stone-700 bg-stone-900 px-3 text-xs font-mono-archival text-[#2DD4BF] hover:border-[#2DD4BF]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Verified Asset ({verifiedMedia.mimeType.split("/")[1]?.toUpperCase()})
                </a>
              );
            })()}
          </div>
        </div>

        {/* Related Artifacts */}
        {relatedArtifacts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-stone-800">
            <h2 className="font-serif-display text-2xl font-semibold text-[#F5EFE6]">
              Related Digital Artifacts
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArtifacts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/artifacts/${rel.slug}`}
                  className="rounded-lg border border-stone-800 bg-[#1A1C20] p-4 hover:border-[#2DD4BF] transition-colors"
                >
                  <span className="font-mono-archival text-[11px] text-[#2DD4BF]">
                    c. {rel.createdYear}
                  </span>
                  <h3 className="mt-1 font-serif-display text-lg font-semibold text-white">
                    {rel.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-400 line-clamp-2">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
