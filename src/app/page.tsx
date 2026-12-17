import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllEvents,
  getAllWebsites,
  getAtlasNodes,
  getMemoryTrails,
} from "@/lib/domain/repository";
import { RECONSTRUCTIONS } from "@/lib/data/reconstructions";
import { WebsiteCard } from "@/components/WebsiteCard";
import { VoicesMarquee } from "@/components/VoicesMarquee";
import { CardStack } from "@/components/ui/card-stack";
import { MuseumSpotlightHero } from "@/components/MuseumSpotlightHero";
import { EditorialSectionHeader } from "@/components/home/EditorialSectionHeader";
import { ArchivalSpecimenPlate } from "@/components/home/ArchivalSpecimenPlate";
import { ErasEditorialSection } from "@/components/home/ErasEditorialSection";
import { TimeMachinePreviewSection } from "@/components/home/TimeMachinePreviewSection";
import { UniverseShowcaseSection } from "@/components/home/UniverseShowcaseSection";
import { CommunitiesAndLabSection } from "@/components/home/CommunitiesAndLabSection";
import { DiscoveryAndContributeSection } from "@/components/home/DiscoveryAndContributeSection";

export default function HomePage() {
  const eras = getAllEras();
  const allWebsites = getAllWebsites();
  const [leadWebsite, ...featuredRest] = allWebsites.slice(0, 5);
  const artifacts = getAllArtifacts().slice(0, 4);
  const events = getAllEvents();
  const communities = getAllCommunities();
  const trails = getMemoryTrails();
  const atlasNodes = getAtlasNodes();

  return (
    <div>
      {/* 02. Museum Entrance / Hero */}
      <MuseumSpotlightHero />

      {/* 03. Eight Eras. One Ever-Evolving Internet. */}
      <ErasEditorialSection eras={eras} />

      {/* 04. Once Online. Never Forgotten. (Asymmetric Featured Lost Websites) */}
      <section className="border-t border-[#DEDAD0] bg-[#EFECE4]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <EditorialSectionHeader
            eyebrow="Verified Collection"
            title="Once Online. Never Forgotten."
            subtitle="Explore discontinued platforms, early search engines, and social networks preserved with Wayback Machine captures and primary-source citations."
            href="/archive"
            linkLabel="Browse Full Archive"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {leadWebsite && (
              <article className="lg:col-span-6 rounded-xl border border-[#DEDAD0] bg-white p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <ArchivalSpecimenPlate
                    catalogCode={`ARC-${leadWebsite.launchDate.slice(0, 4)}`}
                    title={leadWebsite.name}
                    originalUrl={leadWebsite.originalUrl}
                    periodLabel={`${leadWebsite.launchDate.slice(0, 4)}–${leadWebsite.shutdownDate?.slice(0, 4) ?? "Active"}`}
                    category={leadWebsite.category}
                    preservationStatus={leadWebsite.preservationStatus}
                  />
                  <p className="mt-5 text-sm sm:text-base text-[#4A4E54] leading-relaxed">
                    {leadWebsite.summary}
                  </p>
                  <p className="mt-3 text-xs text-[#4A4E54] leading-relaxed">
                    {leadWebsite.culturalSignificance}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0EDE6] flex items-center justify-between">
                  <span className="font-mono-archival text-xs text-[#4A4E54]">
                    {leadWebsite.organizationName}
                  </span>
                  <Link
                    href={`/archive/${leadWebsite.slug}`}
                    className="min-h-[44px] inline-flex items-center gap-1.5 font-mono-archival text-xs font-semibold text-[#0F766E] hover:underline"
                  >
                    Open Full Dossier
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )}

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {featuredRest.map((site) => (
                <WebsiteCard key={site.id} site={site} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 & 07. Curator's Selection & Voices of the Lost Web */}
      <section className="border-t border-[#DEDAD0] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
                Curator&apos;s Selection
              </p>
              <h2 className="mt-1.5 font-serif-display text-3xl font-semibold text-[#16181A]">
                Highlighted Exhibits
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#4A4E54]">
                Step through flagship discontinued platforms with verified
                Wayback Machine provenance.
              </p>
              <CardStack
                autoAdvance
                intervalMs={4500}
                pauseOnHover
                items={allWebsites.slice(0, 5).map((site) => ({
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
              <h2 className="mt-1.5 font-serif-display text-3xl font-semibold text-[#16181A]">
                Voices of the Lost Web
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#4A4E54]">
                Illustrative snapshots of daily life across early online
                communities. Hover to pause.
              </p>
              <VoicesMarquee />
            </div>
          </div>
        </div>
      </section>

      {/* 06. Small Things. Entire Worlds. (Digital Artifacts Gallery) */}
      <section className="border-t border-[#DEDAD0] bg-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <EditorialSectionHeader
            eyebrow="Ephemera & Folk Art"
            title="Small Things. Entire Worlds."
            subtitle="88×31 badges, animated construction cones, profile grids, and interface fragments preserved as cultural specimens."
            href="/artifacts"
            linkLabel="Inspect Artifacts Gallery"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {artifacts.map((artifact) => (
              <Link
                key={artifact.id}
                href={`/artifacts/${artifact.slug}`}
                className="group rounded-lg border border-[#DEDAD0] bg-white p-4 hover:border-[#16181A]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <ArchivalSpecimenPlate
                    catalogCode={`ART-${artifact.createdYear}`}
                    title={artifact.title}
                    periodLabel={`c. ${artifact.createdYear}`}
                    category={artifact.artifactType.replace(/_/g, " ")}
                  />
                  <p className="mt-3.5 text-xs text-[#4A4E54] leading-relaxed line-clamp-3">
                    {artifact.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0EDE6] flex items-center justify-between font-mono-archival text-[11px] text-[#0F766E] font-semibold">
                  <span>{artifact.websiteName ?? "Distributed Web"}</span>
                  <span>Inspect →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 08. The Internet Time Machine Preview */}
      <TimeMachinePreviewSection events={events} />

      {/* 09. The Internet Memory Universe (Nebula 2.0 Showcase) */}
      <UniverseShowcaseSection eras={eras} totalNodes={atlasNodes.length} />

      {/* 10 & 11. Forgotten Communities & Digital Reconstruction Lab */}
      <CommunitiesAndLabSection
        communities={communities}
        reconstructions={RECONSTRUCTIONS}
      />

      {/* 12 & 13. Discovery & Preservation / Contribute */}
      <DiscoveryAndContributeSection
        trails={trails}
        websiteSlugs={allWebsites.map((w) => w.slug)}
      />
    </div>
  );
}
