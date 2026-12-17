import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HistoricalEra } from "@/lib/domain/types";
import { EditorialSectionHeader } from "./EditorialSectionHeader";

export function ErasEditorialSection({ eras }: { eras: HistoricalEra[] }) {
  const [leadEra, ...otherEras] = eras;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <EditorialSectionHeader
        eyebrow="Chronological Wings · 1969–Present"
        title="Eight Eras. One Ever-Evolving Internet."
        subtitle="Move through eight distinct generations of networked culture—from dial-up bulletin boards and hand-coded HTML neighborhoods to modern algorithmic platforms."
        href="/eras"
        linkLabel="Explore All 8 Eras"
      />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {leadEra && (
          <Link
            href={`/eras/${leadEra.slug}`}
            className="group lg:col-span-5 rounded-xl border border-[#DEDAD0] bg-[#0E1012] text-[#F5EFE6] p-6 sm:p-8 flex flex-col justify-between hover:border-[#2DD4BF] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between font-mono-archival text-xs text-[#2DD4BF]">
                <span>WING 01 · {leadEra.periodLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif-display text-3xl font-semibold text-white">
                {leadEra.title}
              </h3>
              <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                {leadEra.summary}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-800 flex flex-wrap gap-2">
              {leadEra.hallmarkTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-stone-700 bg-stone-900 px-2.5 py-1 font-mono-archival text-[11px] text-stone-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Link>
        )}

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {otherEras.map((era, idx) => (
            <Link
              key={era.id}
              href={`/eras/${era.slug}`}
              className={`group rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/60 transition-colors flex flex-col justify-between ${
                idx === 0 ? "sm:col-span-2 bg-[#FAF8F4]" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono-archival text-xs text-[#0F766E] font-semibold">
                  <span>
                    WING 0{idx + 2} · {era.periodLabel}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
                  {era.title}
                </h3>
                <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed line-clamp-2">
                  {era.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F0EDE6] font-mono-archival text-[11px] text-[#4A4E54] truncate">
                {era.hallmarkTechnologies.slice(0, 3).join(" · ")}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
