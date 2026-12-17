import type { PreservationStatus } from "@/lib/domain/types";

interface ArchivalSpecimenPlateProps {
  catalogCode: string;
  title: string;
  originalUrl?: string;
  periodLabel: string;
  category: string;
  preservationStatus?: PreservationStatus;
  variant?: "browser" | "dark" | "paper";
}

export function ArchivalSpecimenPlate({
  catalogCode,
  title,
  originalUrl,
  periodLabel,
  category,
  preservationStatus,
  variant = "browser",
}: ArchivalSpecimenPlateProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`relative overflow-hidden rounded-md border ${
        isDark
          ? "border-stone-700 bg-[#14171A] text-[#F5EFE6]"
          : "border-[#DEDAD0] bg-[#FAF8F4] text-[#16181A]"
      }`}
    >
      {/* Top Archival Window Chrome */}
      <div
        className={`flex items-center justify-between gap-2 border-b px-3 py-2 font-mono-archival text-[10px] ${
          isDark
            ? "border-stone-800 bg-[#0E1012] text-stone-400"
            : "border-[#E5E0D5] bg-[#EFECE4] text-[#4A4E54]"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
          <span>{catalogCode}</span>
        </span>
        <span className="truncate max-w-[65%]">{originalUrl ?? category}</span>
      </div>

      {/* Specimen Plate Body */}
      <div className="p-4 sm:p-5 bg-archival-grid/40">
        <div className="flex items-center justify-between gap-2 font-mono-archival text-[11px]">
          <span className={isDark ? "text-[#2DD4BF]" : "text-[#0F766E]"}>
            {periodLabel}
          </span>
          {preservationStatus && (
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] border ${
                isDark
                  ? "border-stone-700 bg-stone-900 text-stone-300"
                  : "border-[#DEDAD0] bg-white text-[#4A4E54]"
              }`}
            >
              {preservationStatus.replace(/_/g, " ")}
            </span>
          )}
        </div>

        <p
          className={`mt-3 font-serif-display text-xl sm:text-2xl font-semibold leading-snug ${
            isDark ? "text-white" : "text-[#16181A]"
          }`}
        >
          {title}
        </p>

        <p
          className={`mt-1.5 font-mono-archival text-[11px] uppercase tracking-wider ${
            isDark ? "text-stone-400" : "text-[#4A4E54]"
          }`}
        >
          {category} · Archival Specimen
        </p>
      </div>
    </div>
  );
}
