import Link from "next/link";
import { Archive, Compass, FileCheck2 } from "lucide-react";
import type { MemoryTrail } from "@/lib/domain/types";
import { RandomExhibitButton } from "@/components/RandomExhibitButton";

export function DiscoveryAndContributeSection({
  trails,
  websiteSlugs,
}: {
  trails: MemoryTrail[];
  websiteSlugs: string[];
}) {
  return (
    <section className="border-t border-[#DEDAD0] bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Guided Discovery & Memory Trails */}
          <div className="lg:col-span-7 rounded-xl border border-[#DEDAD0] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
                Curated Expeditions
              </p>
              <h2 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                Discover Something Forgotten
              </h2>
              <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
                Follow multi-stop Memory Trails linking physical founding cities,
                lost platforms, and digital ephemera—or jump straight to a random
                verified exhibit.
              </p>

              <ul className="mt-6 space-y-3">
                {trails.map((trail) => (
                  <li key={trail.id}>
                    <Link
                      href="/discover"
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#DEDAD0] bg-[#FAF8F4] px-4 py-3 hover:border-[#0D9488] transition-colors"
                    >
                      <div>
                        <p className="font-serif-display text-base font-semibold text-[#16181A]">
                          {trail.title}
                        </p>
                        <p className="font-mono-archival text-[11px] text-[#4A4E54]">
                          {trail.stops.length} stops · ~{trail.estimatedMinutes} min
                        </p>
                      </div>
                      <Compass className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#F0EDE6] flex flex-wrap items-center justify-between gap-3">
              <RandomExhibitButton slugs={websiteSlugs} />
              <Link
                href="/discover"
                className="min-h-[44px] inline-flex items-center font-mono-archival text-xs font-semibold text-[#0F766E] hover:underline"
              >
                Explore All Trails →
              </Link>
            </div>
          </div>

          {/* Preservation & Contribute */}
          <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-[#0E1012] text-[#F5EFE6] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF] font-semibold">
                Public Preservation
              </p>
              <h2 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-semibold text-white">
                Help Preserve Internet Memory
              </h2>
              <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                Every entry in The Museum of Lost Internet requires verifiable
                archival provenance. Submit missing websites, Wayback snapshots,
                or historical corrections for editorial review.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-stone-300 font-mono-archival">
                <li className="flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  Moderated editorial approval before publication
                </li>
                <li className="flex items-center gap-2">
                  <Archive className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  Primary-source &amp; Wayback citation required
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contribute"
                className="min-h-[44px] inline-flex items-center justify-center rounded-md bg-[#0F766E] px-5 text-sm font-medium text-white hover:bg-[#115E59] transition-colors"
              >
                Submit to Archive
              </Link>
              <Link
                href="/sources"
                className="min-h-[44px] inline-flex items-center justify-center rounded-md border border-stone-700 px-5 text-sm font-medium text-stone-200 hover:border-[#2DD4BF] transition-colors"
              >
                Sources &amp; Ethics
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
