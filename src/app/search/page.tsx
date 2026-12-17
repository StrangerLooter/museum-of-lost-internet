import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { runAdvancedSearch } from "@/lib/search/search-service";
import type {
  SearchEntityType,
  SearchSortOption,
} from "@/lib/search/search-types";

export const metadata: Metadata = {
  title: "Search Archive",
  description:
    "Search across lost websites, digital artifacts, historical eras, communities, events, and verified claims.",
  robots: { index: false, follow: true },
};

const VALID_TYPES = new Set<SearchEntityType>([
  "all",
  "website",
  "artifact",
  "community",
  "era",
  "event",
  "claim",
]);

const VALID_SORTS = new Set<SearchSortOption>([
  "relevance",
  "alpha_asc",
  "alpha_desc",
  "date_asc",
  "date_desc",
]);

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const raw = await searchParams;
  const q = (raw.q ?? "").slice(0, 120);
  const type = VALID_TYPES.has(raw.type as SearchEntityType)
    ? (raw.type as SearchEntityType)
    : "all";
  const sort = VALID_SORTS.has(raw.sort as SearchSortOption)
    ? (raw.sort as SearchSortOption)
    : "relevance";
  const page = Math.max(1, Number.parseInt(raw.page ?? "1", 10) || 1);

  const response = runAdvancedSearch({
    q,
    type,
    era: raw.era || undefined,
    category: raw.category || undefined,
    technology: raw.technology || undefined,
    status: raw.status || undefined,
    hasSources: raw.hasSources === "with_sources" ? "with_sources" : "all",
    sort,
    page,
    pageSize: 12,
  });

  const buildPageHref = (targetPage: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (type !== "all") sp.set("type", type);
    if (raw.era) sp.set("era", raw.era);
    if (raw.category) sp.set("category", raw.category);
    if (raw.technology) sp.set("technology", raw.technology);
    if (raw.status) sp.set("status", raw.status);
    if (sort !== "relevance") sp.set("sort", sort);
    sp.set("page", String(targetPage));
    return `/search?${sp.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Unified Research Engine
        </p>
        <h1 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Search the Museum
        </h1>

        <form action="/search" method="GET" className="mt-6 flex flex-col sm:flex-row gap-3 max-w-3xl">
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
              defaultValue={q}
              placeholder="Search GeoCities, Flash, social networking, 1996, Wayback..."
              className="w-full min-h-[48px] rounded-md border border-[#DEDAD0] bg-white pl-10 pr-4 text-sm text-[#16181A]"
            />
          </div>
          <select
            name="type"
            aria-label="Entity type filter"
            defaultValue={type}
            className="min-h-[48px] rounded-md border border-[#DEDAD0] bg-white px-3 text-sm text-[#16181A]"
          >
            <option value="all">All Collections</option>
            <option value="website">Lost Websites</option>
            <option value="artifact">Digital Artifacts</option>
            <option value="community">Communities</option>
            <option value="era">Historical Eras</option>
            <option value="event">Historical Events</option>
            <option value="claim">Verified Claims</option>
          </select>
          <button
            type="submit"
            className="min-h-[48px] px-6 rounded-md bg-[#16181A] text-sm font-medium text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Real Index Suggestions */}
        {response.suggestions.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono-archival text-[11px] text-[#4A4E54]">
              Indexed terms:
            </span>
            {response.suggestions.slice(0, 6).map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="rounded border border-[#DEDAD0] bg-white px-2.5 py-1 font-mono-archival text-[11px] text-[#16181A] hover:border-[#0D9488] hover:text-[#0F766E]"
              >
                {term}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono-archival text-xs text-[#4A4E54]">
          <span>
            {response.totalCount}{" "}
            {response.totalCount === 1 ? "result" : "results"}
            {q ? ` for "${q}"` : " across indexed museum records"} · Page{" "}
            {response.page} of {response.totalPages}
          </span>
          <Link
            href="/explore/graph"
            className="text-[#0F766E] font-semibold hover:underline"
          >
            Explore Knowledge Graph →
          </Link>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3">
          <details open className="rounded-xl border border-[#DEDAD0] bg-white p-5">
            <summary className="flex items-center justify-between font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A] cursor-pointer list-none">
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                Refine &amp; Sort
              </span>
            </summary>

            <form action="/search" method="GET" className="mt-4 space-y-4 text-xs">
              <input type="hidden" name="q" value={q} />
              <input type="hidden" name="type" value={type} />

              <div>
                <label htmlFor="filter-sort" className="block font-mono-archival text-[11px] text-[#4A4E54] mb-1">
                  Sort By
                </label>
                <select
                  id="filter-sort"
                  name="sort"
                  defaultValue={sort}
                  className="w-full min-h-[40px] rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 text-[#16181A]"
                >
                  <option value="relevance">Relevance</option>
                  <option value="date_asc">Oldest First</option>
                  <option value="date_desc">Newest First</option>
                  <option value="alpha_asc">A → Z</option>
                  <option value="alpha_desc">Z → A</option>
                </select>
              </div>

              <div>
                <label htmlFor="filter-era" className="block font-mono-archival text-[11px] text-[#4A4E54] mb-1">
                  Historical Era
                </label>
                <select
                  id="filter-era"
                  name="era"
                  defaultValue={raw.era ?? ""}
                  className="w-full min-h-[40px] rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 text-[#16181A]"
                >
                  <option value="">All Eras</option>
                  {response.facets.eras.map((e) => (
                    <option key={e.slug} value={e.slug}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-category" className="block font-mono-archival text-[11px] text-[#4A4E54] mb-1">
                  Category
                </label>
                <select
                  id="filter-category"
                  name="category"
                  defaultValue={raw.category ?? ""}
                  className="w-full min-h-[40px] rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 text-[#16181A]"
                >
                  <option value="">All Categories</option>
                  {response.facets.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-tech" className="block font-mono-archival text-[11px] text-[#4A4E54] mb-1">
                  Technology
                </label>
                <select
                  id="filter-tech"
                  name="technology"
                  defaultValue={raw.technology ?? ""}
                  className="w-full min-h-[40px] rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 text-[#16181A]"
                >
                  <option value="">Any Technology</option>
                  {response.facets.technologies.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-status" className="block font-mono-archival text-[11px] text-[#4A4E54] mb-1">
                  Preservation Status
                </label>
                <select
                  id="filter-status"
                  name="status"
                  defaultValue={raw.status ?? ""}
                  className="w-full min-h-[40px] rounded border border-[#DEDAD0] bg-[#FAF8F4] px-2.5 text-[#16181A]"
                >
                  <option value="">Any Status</option>
                  {response.facets.statuses.map((st) => (
                    <option key={st} value={st}>
                      {st.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 min-h-[40px] rounded bg-[#0F766E] px-3 font-mono-archival font-medium text-white hover:bg-[#115E59] cursor-pointer"
                >
                  Apply
                </button>
                <Link
                  href="/search"
                  className="min-h-[40px] inline-flex items-center justify-center rounded border border-[#DEDAD0] px-3 font-mono-archival text-[#4A4E54] hover:text-[#16181A]"
                >
                  Reset
                </Link>
              </div>
            </form>
          </details>
        </aside>

        {/* Ranked Results */}
        <div className="lg:col-span-9 space-y-4">
          {response.results.length === 0 ? (
            <div className="rounded-xl border border-[#DEDAD0] bg-white p-10 text-center space-y-3">
              <p className="font-serif-display text-2xl text-[#16181A]">
                No matching records in the archive
              </p>
              <p className="text-sm text-[#4A4E54]">
                Try broadening your query or clearing active filters.
              </p>
              <Link
                href="/search"
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#16181A] px-5 text-xs font-mono-archival font-medium text-white hover:bg-[#0F766E]"
              >
                Clear All Filters
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {response.results.map(({ document: doc, matchedSignals }) => (
                <li
                  key={`${doc.entityType}-${doc.id}`}
                  className="rounded-xl border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/60 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {doc.thumbnailUrl && (
                      <div className="shrink-0 w-full sm:w-28 h-20 rounded border border-[#DEDAD0] bg-[#FAF8F4] p-1.5 flex items-center justify-center overflow-hidden">
                        <Image
                          src={doc.thumbnailUrl}
                          alt={doc.title}
                          width={112}
                          height={80}
                          className="max-h-full w-auto object-contain"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono-archival text-[11px]">
                        <span className="rounded bg-[#F0FDFA] border border-teal-200 px-2 py-0.5 font-semibold uppercase text-[#0F766E]">
                          {doc.entityType}
                        </span>
                        <span className="text-[#4A4E54]">{doc.dateLabel}</span>
                        <span className="text-[#4A4E54]">· {doc.category}</span>
                        {doc.hasSources && (
                          <span className="text-[#0F766E]">
                            · {doc.sourceCount} {doc.sourceCount === 1 ? "source" : "sources"}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1.5 font-serif-display text-xl font-semibold text-[#16181A]">
                        <Link href={doc.href} className="hover:text-[#0F766E]">
                          {doc.title}
                        </Link>
                      </h2>
                      <p className="font-mono-archival text-xs text-[#4A4E54] truncate">
                        {doc.subtitle}
                      </p>
                      <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed line-clamp-2">
                        {doc.summary}
                      </p>

                      {matchedSignals.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {matchedSignals.map((sig) => (
                            <span
                              key={sig}
                              className="rounded bg-[#F7F5F0] border border-[#DEDAD0] px-2 py-0.5 font-mono-archival text-[10px] text-[#4A4E54]"
                            >
                              Match: {sig}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Pagination */}
          {response.totalPages > 1 && (
            <nav
              aria-label="Search pagination"
              className="pt-4 flex items-center justify-between border-t border-[#DEDAD0]"
            >
              {response.page > 1 ? (
                <Link
                  href={buildPageHref(response.page - 1)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-md border border-[#DEDAD0] bg-white px-4 text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0D9488]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </Link>
              ) : (
                <span />
              )}

              <span className="font-mono-archival text-xs text-[#4A4E54]">
                Page {response.page} / {response.totalPages}
              </span>

              {response.page < response.totalPages ? (
                <Link
                  href={buildPageHref(response.page + 1)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-md border border-[#DEDAD0] bg-white px-4 text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0D9488]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
