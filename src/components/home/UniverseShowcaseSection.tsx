import Link from "next/link";
import { Compass, Orbit } from "lucide-react";
import type { HistoricalEra } from "@/lib/domain/types";

export function UniverseShowcaseSection({
  eras,
  totalNodes,
}: {
  eras: HistoricalEra[];
  totalNodes: number;
}) {
  return (
    <section className="border-y border-stone-800 bg-[#0E1012] bg-obsidian-grid text-[#F5EFE6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF] font-semibold">
              Signature Exhibition · Nebula 2.0
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              The Internet Memory Universe
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-xl">
              Navigate an eight-sector spatial archive of websites, digital
              artifacts, and historical relationships. Designed with
              demand-based Three.js rendering, device-tier budgets, and a full
              2D timeline fallback.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/museum"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#0F766E] px-5 text-sm font-medium text-white hover:bg-[#115E59] transition-colors"
              >
                <Orbit className="h-4 w-4" aria-hidden="true" />
                Enter Memory Universe
              </Link>
              <Link
                href="/timeline"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-stone-700 bg-stone-900 px-5 text-sm font-medium text-[#F5EFE6] hover:border-[#2DD4BF] transition-colors"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Open History Atlas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-stone-800 bg-[#14171A] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3 font-mono-archival text-xs">
                <span className="text-[#2DD4BF]">8 ERA SECTORS</span>
                <span className="text-stone-400">{totalNodes} GEOGRAPHIC HUBS</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {eras.map((era, idx) => (
                  <Link
                    key={era.id}
                    href={`/museum?era=${era.slug}`}
                    className="rounded-md border border-stone-800 bg-stone-900/70 p-3 hover:border-[#2DD4BF] transition-colors"
                  >
                    <span className="font-mono-archival text-[10px] text-[#2DD4BF]">
                      0{idx + 1} · {era.periodLabel}
                    </span>
                    <p className="mt-1 font-serif-display text-sm font-semibold text-white truncate">
                      {era.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
