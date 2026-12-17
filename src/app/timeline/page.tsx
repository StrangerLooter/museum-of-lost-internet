import Link from "next/link";
import type { Metadata } from "next";
import {
  getAllEras,
  getAllEvents,
  getAllWebsites,
  getAtlasNodes,
} from "@/lib/domain/repository";
import { ScrollEraStory } from "@/components/ScrollEraStory";
import { AtlasLauncher } from "@/components/atlas/AtlasLauncher";

export const metadata: Metadata = {
  title: "Internet Time Machine",
  description:
    "Chronological journey through internet history from Pre-Web networks to the modern AI era.",
};

export default function TimelinePage() {
  const eras = getAllEras();
  const events = getAllEvents();
  const websites = getAllWebsites();
  const atlasNodes = getAtlasNodes();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Chronological Explorer
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          The Internet Time Machine
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Jump to any era using the accessible period index below, or scroll
          chronologically through key platform launches, shutdowns, and
          technological shifts.
        </p>

        {/* Accessible single-pointer era jump buttons (WCAG 2.2 AA 2.5.7) */}
        <nav aria-label="Jump to historical era" className="mt-6 flex flex-wrap gap-2">
          {eras.map((era) => (
            <a
              key={era.id}
              href={`#${era.slug}`}
              className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-md border border-[#DEDAD0] bg-white text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0D9488] hover:text-[#0F766E] transition-colors"
            >
              {era.periodLabel}
            </a>
          ))}
        </nav>
      </header>

      <ScrollEraStory />

      <AtlasLauncher nodes={atlasNodes} eras={eras} />

      <ol className="mt-12 space-y-14 relative border-l-2 border-[#DEDAD0] ml-3 pl-6 sm:pl-8">
        {eras.map((era) => {
          const eraEvents = events.filter((ev) => ev.eraSlug === era.slug);
          const eraSites = websites.filter((w) => w.eraSlugs.includes(era.slug));

          return (
            <li key={era.id} id={era.slug} className="relative">
              <span
                className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-[#0D9488] bg-[#F7F5F0]"
                aria-hidden="true"
              />
              <div className="rounded-lg border border-[#DEDAD0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-archival text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {era.periodLabel}
                  </span>
                  <Link
                    href={`/eras/${era.slug}`}
                    className="text-xs font-mono-archival font-medium text-[#16181A] underline underline-offset-4 hover:text-[#0F766E]"
                  >
                    Open Era Wing →
                  </Link>
                </div>

                <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[#16181A]">
                  {era.title}
                </h2>
                <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
                  {era.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {era.hallmarkTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#F7F5F0] border border-[#DEDAD0] font-mono-archival text-[11px] text-[#4A4E54]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {eraEvents.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#F0EDE6]">
                    <h3 className="font-mono-archival text-xs uppercase tracking-wider text-[#4A4E54] font-semibold">
                      Key Milestones
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {eraEvents.map((ev) => (
                        <li key={ev.id} className="text-sm">
                          <span className="font-mono-archival text-xs font-semibold text-[#16181A] mr-2">
                            {ev.eventDate}
                          </span>
                          <span className="font-medium text-[#16181A]">
                            {ev.title}:
                          </span>{" "}
                          <span className="text-[#4A4E54]">{ev.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {eraSites.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex flex-wrap items-center gap-2">
                    <span className="font-mono-archival text-xs text-[#4A4E54]">
                      Exhibits:
                    </span>
                    {eraSites.map((site) => (
                      <Link
                        key={site.id}
                        href={`/archive/${site.slug}`}
                        className="inline-flex items-center px-2.5 py-1 rounded border border-[#DEDAD0] bg-[#F7F5F0] text-xs font-medium text-[#16181A] hover:border-[#0D9488] hover:text-[#0F766E]"
                      >
                        {site.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
