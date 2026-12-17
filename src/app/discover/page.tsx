import Link from "next/link";
import type { Metadata } from "next";
import { Compass, Network } from "lucide-react";
import {
  getAllEras,
  getAllWebsites,
  getMemoryTrails,
  getWebsiteCategories,
} from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";
import { RememberCards } from "@/components/RememberCards";
import { RandomExhibitButton } from "@/components/RandomExhibitButton";
import { MemoryTrailsSection } from "@/components/MemoryTrailsSection";

export const metadata: Metadata = {
  title: "Guided Discovery",
  description:
    "Explore curated thematic trails and serendipitous discoveries across lost internet history.",
};

const CURATED_TRAILS = [
  {
    title: "The Handmade 1990s Web",
    subtitle: "Before algorithmic feeds, people built neighborhoods and directories by hand.",
    slugs: ["geocities", "yahoo-directory", "altavista"],
  },
  {
    title: "Early Social Graphs & Diaries",
    subtitle: "How friend lists, custom CSS profiles, and journals shaped modern social media.",
    slugs: ["livejournal", "friendster", "myspace", "orkut"],
  },
  {
    title: "Open Feeds, Flash & 6-Second Loops",
    subtitle: "Platforms that defined RSS reading, browser animation, and short-form video.",
    slugs: ["newgrounds", "google-reader", "vine"],
  },
];

export default function DiscoverPage() {
  const allSites = getAllWebsites();
  const eras = getAllEras();
  const categories = getWebsiteCategories();
  const trails = getMemoryTrails();
  const allSlugs = allSites.map((s) => s.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
            Serendipity &amp; Curated Trails
          </p>
          <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
            Guided Discovery
          </h1>
          <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
            Follow thematic exhibition trails across eras, or jump directly to
            an unexpected exhibit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/explore/graph"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#DEDAD0] bg-white px-4 text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0D9488] hover:text-[#0F766E]"
          >
            <Network className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            Knowledge Graph
          </Link>
          <RandomExhibitButton slugs={allSlugs} />
        </div>
      </header>

      {/* Discovery Pathways: Era, Category & Preservation Status */}
      <section aria-label="Browse by Era, Category, and Preservation Status" className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-[#DEDAD0] bg-white p-5">
          <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#0F766E]">
            By Historical Era
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {eras.map((era) => (
              <Link
                key={era.id}
                href={`/search?era=${era.slug}`}
                className="rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 py-1 text-xs font-mono-archival text-[#16181A] hover:border-[#0D9488]"
              >
                {era.periodLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DEDAD0] bg-white p-5">
          <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#0F766E]">
            By Platform Category
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/search?category=${encodeURIComponent(cat)}`}
                className="rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 py-1 text-xs font-mono-archival text-[#16181A] hover:border-[#0D9488]"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DEDAD0] bg-white p-5">
          <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#0F766E]">
            By Preservation Status
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { key: "PARTIALLY_ARCHIVED", label: "Partially Archived" },
              { key: "ARCHIVED_INTERACTIVE", label: "Interactive Archive" },
              { key: "SCREENSHOT_ONLY", label: "Screenshots Only" },
              { key: "LOST", label: "Lost / Unrecovered" },
            ].map((st) => (
              <Link
                key={st.key}
                href={`/search?status=${st.key}`}
                className="rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 py-1 text-xs font-mono-archival text-[#16181A] hover:border-[#0D9488]"
              >
                {st.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-12 space-y-14">
        {CURATED_TRAILS.map((trail) => {
          const sites = trail.slugs
            .map((s) => allSites.find((w) => w.slug === s))
            .filter((w): w is NonNullable<typeof w> => Boolean(w));

          return (
            <section key={trail.title}>
              <div className="flex items-center gap-2 font-mono-archival text-xs text-[#0F766E] font-semibold">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Curated Trail
              </div>
              <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
                {trail.title}
              </h2>
              <p className="mt-1 text-sm text-[#4A4E54]">{trail.subtitle}</p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sites.map((site) => (
                  <WebsiteCard key={site.id} site={site} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <MemoryTrailsSection trails={trails} />

      <RememberCards />
    </div>
  );
}
