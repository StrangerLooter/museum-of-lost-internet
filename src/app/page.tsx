import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import {
  getAllArtifacts,
  getAllEras,
  getAllWebsites,
} from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";
import { VoicesMarquee } from "@/components/VoicesMarquee";
import { CardStack } from "@/components/ui/card-stack";
import { MuseumSpotlightHero } from "@/components/MuseumSpotlightHero";

export default function HomePage() {
  const eras = getAllEras();
  const websites = getAllWebsites().slice(0, 6);
  const artifacts = getAllArtifacts().slice(0, 4);

  return (
    <div>
      <MuseumSpotlightHero />

      {/* Featured Internet Eras */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono-archival text-xs uppercase tracking-widest text-[#4A4E54]">
              Chronological Wings
            </p>
            <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
              Travel Through Internet Eras
            </h2>
          </div>
          <Link
            href="/eras"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
          >
            All 8 Eras
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {eras.map((era) => (
            <Link
              key={era.id}
              href={`/eras/${era.slug}`}
              className="group rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                  {era.periodLabel}
                </span>
                <h3 className="mt-2 font-serif-display text-lg font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
                  {era.title}
                </h3>
                <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed line-clamp-3">
                  {era.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F0EDE6] font-mono-archival text-[11px] text-[#4A4E54] truncate">
                {era.hallmarkTechnologies.slice(0, 3).join(" · ")}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Lost Websites */}
      <section className="border-t border-[#DEDAD0] bg-[#EFECE4]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#4A4E54]">
                Verified Collection
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                Featured Lost Websites
              </h2>
            </div>
            <Link
              href="/archive"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
            >
              Full Archive
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((site) => (
              <WebsiteCard key={site.id} site={site} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Preserved Artifacts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono-archival text-xs uppercase tracking-widest text-[#4A4E54]">
              Ephemera &amp; Folk Art
            </p>
            <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
              Digital Artifacts Gallery
            </h2>
          </div>
          <Link
            href="/artifacts"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
          >
            Inspect Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {artifacts.map((artifact) => (
            <Link
              key={artifact.id}
              href={`/artifacts/${artifact.slug}`}
              className="group rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/50 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono-archival text-[#4A4E54]">
                <span>c. {artifact.createdYear}</span>
                <Layers className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-serif-display text-lg font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
                {artifact.title}
              </h3>
              <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed line-clamp-3">
                {artifact.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Highlights & Community Memories */}
      <section className="border-t border-[#DEDAD0] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
                Curator&apos;s Stack
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                Highlighted Exhibits
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#4A4E54]">
                Flip through flagship discontinued platforms with verified
                Wayback Machine provenance.
              </p>
              <CardStack
                autoAdvance
                intervalMs={4500}
                pauseOnHover
                items={websites.slice(0, 5).map((site) => ({
                  id: site.id,
                  title: site.name,
                  description: site.summary,
                  eraLabel: `${site.launchDate.slice(0, 4)}–${site.shutdownDate?.slice(0, 4) ?? "Active"}`,
                  href: `/archive/${site.slug}`,
                  badge: site.category,
                }))}
              />
            </div>

            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
                Cultural Memory
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                Voices of the Lost Web
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#4A4E54]">
                Hover to pause and read snapshots of daily life across early
                online communities.
              </p>
              <VoicesMarquee />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
