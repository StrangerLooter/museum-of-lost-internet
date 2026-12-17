import Link from "next/link";
import type { Metadata } from "next";
import { getAllArtifacts } from "@/lib/domain/repository";
import { EpistemicBadge } from "@/components/EpistemicBadge";
import { CarouselStacked } from "@/components/ui/carousel-stacked";

export const metadata: Metadata = {
  title: "Digital Artifacts Gallery",
  description:
    "Curated archive of historical web screenshots, 88x31 badges, animated GIFs, and early interface elements.",
};

export default function ArtifactsPage() {
  const artifacts = getAllArtifacts();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Visual &amp; Cultural Ephemera
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Digital Artifacts Gallery
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Individual historical fragments—from 88×31 web badges to iconic
          interface modules—cataloged with dates, dimensions, and provenance.
        </p>
      </header>

      <section className="mt-8" aria-label="Featured Artifact Spotlight">
        <CarouselStacked
          slides={artifacts.map((art) => ({
            slug: art.slug,
            title: art.title,
            meta: `c. ${art.createdYear} · ${art.dimensions ?? art.mimeType}`,
            summary: art.historicalContext,
            href: `/artifacts/${art.slug}`,
          }))}
        />
      </section>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {artifacts.map((art) => (
          <article
            key={art.id}
            className="rounded-lg border border-[#DEDAD0] bg-white p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-archival text-xs text-[#4A4E54]">
                  c. {art.createdYear} · {art.dimensions ?? art.mimeType}
                </span>
                <EpistemicBadge type={art.epistemicType} />
              </div>

              <h2 className="mt-3 font-serif-display text-xl font-semibold text-[#16181A]">
                <Link href={`/artifacts/${art.slug}`} className="hover:text-[#0F766E]">
                  {art.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
                {art.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex items-center justify-between text-xs font-mono-archival">
              <span className="text-[#4A4E54]">{art.websiteName ?? "Web Culture"}</span>
              <Link
                href={`/artifacts/${art.slug}`}
                className="text-[#0F766E] font-medium hover:underline"
              >
                Inspect →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
