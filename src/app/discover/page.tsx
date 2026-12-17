import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { getAllWebsites } from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";
import { RememberCards } from "@/components/RememberCards";
import { RandomExhibitButton } from "@/components/RandomExhibitButton";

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

        <RandomExhibitButton slugs={allSlugs} />
      </header>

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

      <RememberCards />
    </div>
  );
}
