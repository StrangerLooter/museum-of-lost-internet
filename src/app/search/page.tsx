import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { SearchQuerySchema } from "@/lib/domain/schemas";
import { searchMuseum } from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";

export const metadata: Metadata = {
  title: "Search Archive",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; era?: string }>;
}) {
  const raw = await searchParams;
  const parsed = SearchQuerySchema.safeParse(raw);
  const input = parsed.success
    ? parsed.data
    : { q: "", type: "all" as const };

  const results = searchMuseum(input);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Search the Museum
        </h1>
        <form action="/search" method="GET" className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
          <label htmlFor="unified-search" className="sr-only">
            Search query
          </label>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A4E54]"
              aria-hidden="true"
            />
            <input
              id="unified-search"
              name="q"
              type="search"
              defaultValue={input.q}
              placeholder="Search websites, eras, artifacts, communities, events..."
              className="w-full min-h-[48px] rounded-md border border-[#DEDAD0] bg-white pl-10 pr-4 text-sm text-[#16181A]"
            />
          </div>
          <select
            name="type"
            aria-label="Entity type filter"
            defaultValue={input.type}
            className="min-h-[48px] rounded-md border border-[#DEDAD0] bg-white px-3 text-sm text-[#16181A]"
          >
            <option value="all">All Collections</option>
            <option value="website">Lost Websites</option>
            <option value="artifact">Artifacts</option>
            <option value="era">Eras</option>
            <option value="community">Communities</option>
            <option value="event">Events</option>
          </select>
          <button
            type="submit"
            className="min-h-[48px] px-6 rounded-md bg-[#16181A] text-sm font-medium text-white hover:bg-[#2C3035] cursor-pointer"
          >
            Search
          </button>
        </form>
        <p className="mt-4 font-mono-archival text-xs text-[#4A4E54]">
          {results.totalCount} {results.totalCount === 1 ? "result" : "results"}
          {input.q ? ` for "${input.q}"` : " across all verified collections"}
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {results.websites.length > 0 && (
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Lost Websites ({results.websites.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.websites.map((site) => (
                <WebsiteCard key={site.id} site={site} />
              ))}
            </div>
          </section>
        )}

        {results.artifacts.length > 0 && (
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Digital Artifacts ({results.artifacts.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.artifacts.map((art) => (
                <Link
                  key={art.id}
                  href={`/artifacts/${art.slug}`}
                  className="rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#0D9488]"
                >
                  <span className="font-mono-archival text-xs text-[#0F766E]">
                    c. {art.createdYear}
                  </span>
                  <h3 className="mt-1 font-serif-display text-lg font-semibold text-[#16181A]">
                    {art.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4E54]">{art.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.eras.length > 0 && (
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Historical Eras ({results.eras.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.eras.map((era) => (
                <Link
                  key={era.id}
                  href={`/eras/${era.slug}`}
                  className="rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#0D9488]"
                >
                  <span className="font-mono-archival text-xs text-[#0F766E]">
                    {era.periodLabel}
                  </span>
                  <h3 className="mt-1 font-serif-display text-lg font-semibold text-[#16181A]">
                    {era.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4E54]">{era.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.communities.length > 0 && (
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Forgotten Communities ({results.communities.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.communities.map((comm) => (
                <Link
                  key={comm.id}
                  href={`/communities/${comm.slug}`}
                  className="rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#0D9488]"
                >
                  <span className="font-mono-archival text-xs text-[#0F766E]">
                    {comm.platformType}
                  </span>
                  <h3 className="mt-1 font-serif-display text-lg font-semibold text-[#16181A]">
                    {comm.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4E54]">{comm.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.events.length > 0 && (
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Historical Events ({results.events.length})
            </h2>
            <ul className="mt-4 space-y-3">
              {results.events.map((ev) => (
                <li
                  key={ev.id}
                  className="rounded-lg border border-[#DEDAD0] bg-white p-4"
                >
                  <span className="font-mono-archival text-xs font-semibold text-[#0F766E] mr-2">
                    {ev.eventDate}
                  </span>
                  <strong className="text-[#16181A]">{ev.title}</strong>
                  <p className="mt-1 text-sm text-[#4A4E54]">{ev.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
