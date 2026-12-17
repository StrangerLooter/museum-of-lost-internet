import Link from "next/link";
import type { Metadata } from "next";
import { getAllEras, getWebsitesByEra } from "@/lib/domain/repository";
import { BubblePosterBand } from "@/components/ui/bubble-poster-band";

export const metadata: Metadata = {
  title: "Internet Eras",
  description: "Explore the eight historical eras of the internet.",
};

export default function ErasPage() {
  const eras = getAllEras();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Historical Periodization
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Internet Eras
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Eight editorial periods tracing how protocols, design languages, and
          digital communities evolved from pre-web networks to the AI era.
        </p>
      </header>

      <div className="mt-8">
        <BubblePosterBand
          kicker="Swiss Poster Archive · 1969–Present"
          title="Eight Generations of the Networked World"
          subtitle="From ARPANET and dial-up BBSs to GeoCities, Flash portals, and the modern AI web."
        />
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {eras.map((era) => {
          const count = getWebsitesByEra(era.slug).length;
          return (
            <Link
              key={era.id}
              href={`/eras/${era.slug}`}
              className="group rounded-lg border border-[#DEDAD0] bg-white p-6 hover:border-[#16181A]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono-archival text-xs">
                  <span className="font-semibold text-[#0F766E]">
                    {era.periodLabel}
                  </span>
                  <span className="text-[#4A4E54]">
                    {count} {count === 1 ? "exhibit" : "exhibits"}
                  </span>
                </div>
                <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
                  {era.title}
                </h2>
                <p className="mt-3 text-sm text-[#4A4E54] leading-relaxed">
                  {era.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex flex-wrap gap-1.5">
                {era.hallmarkTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-[#F7F5F0] border border-[#DEDAD0] font-mono-archival text-[11px] text-[#4A4E54]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
