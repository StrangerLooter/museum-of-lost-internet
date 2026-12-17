import Link from "next/link";
import type { Metadata } from "next";
import {
  filterWebsites,
  getAllEras,
  getWebsiteCategories,
} from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";
import { ThreeDFolder } from "@/components/ui/three-d-folder";

export const metadata: Metadata = {
  title: "Lost Websites Archive",
  description:
    "Searchable collection of forgotten, discontinued, and historically significant websites with verified Wayback Machine provenance.",
};

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; era?: string; category?: string; status?: string }>;
}) {
  const params = await searchParams;
  const eras = getAllEras();
  const categories = getWebsiteCategories();
  const websites = filterWebsites({
    q: params.q,
    era: params.era,
    category: params.category,
    status: params.status,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Curated Directory
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          The Lost Websites Archive
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Every entry documents original URLs, launch and shutdown dates,
          cultural impact, and verified Internet Archive Wayback captures.
        </p>

        {/* Server-rendered accessible filter form */}
        <form
          action="/archive"
          method="GET"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          <div className="lg:col-span-2">
            <label htmlFor="archive-q" className="sr-only">
              Filter by keyword
            </label>
            <input
              id="archive-q"
              name="q"
              type="search"
              defaultValue={params.q ?? ""}
              placeholder="Filter by name, URL, or tag..."
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-white px-3.5 text-sm text-[#16181A]"
            />
          </div>

          <div>
            <label htmlFor="archive-era" className="sr-only">
              Filter by era
            </label>
            <select
              id="archive-era"
              name="era"
              defaultValue={params.era ?? ""}
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-white px-3 text-sm text-[#16181A]"
            >
              <option value="">All Eras</option>
              {eras.map((era) => (
                <option key={era.id} value={era.slug}>
                  {era.periodLabel} — {era.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="archive-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="archive-category"
              name="category"
              defaultValue={params.category ?? ""}
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-white px-3 text-sm text-[#16181A]"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 min-h-[44px] rounded-md bg-[#16181A] px-4 text-sm font-medium text-white hover:bg-[#2C3035] cursor-pointer"
            >
              Apply
            </button>
            {(params.q || params.era || params.category || params.status) && (
              <Link
                href="/archive"
                className="min-h-[44px] inline-flex items-center px-3 rounded-md border border-[#DEDAD0] bg-white text-xs font-mono-archival text-[#16181A] hover:border-[#16181A]"
              >
                Reset
              </Link>
            )}
          </div>
        </form>
      </header>

      <div className="mt-6 flex items-center justify-between text-xs font-mono-archival text-[#4A4E54]">
        <span>
          Showing {websites.length} {websites.length === 1 ? "exhibit" : "exhibits"}
        </span>
      </div>

      {websites.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[#DEDAD0] bg-white p-10 text-center">
          <p className="font-serif-display text-xl text-[#16181A]">
            No matching exhibits found.
          </p>
          <p className="mt-2 text-sm text-[#4A4E54]">
            Try clearing your filters or searching the full museum catalog.
          </p>
          <Link
            href="/archive"
            className="mt-4 inline-flex min-h-[44px] items-center px-4 rounded-md bg-[#16181A] text-sm font-medium text-white"
          >
            View All Exhibits
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {websites.map((site) => (
            <WebsiteCard key={site.id} site={site} />
          ))}
        </div>
      )}

      <section className="mt-16 pt-12 border-t border-[#DEDAD0]">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Interactive Folders
        </p>
        <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
          Early Web Neighborhoods &amp; Directories
        </h2>
        <p className="mt-2 mb-6 text-sm text-[#4A4E54]">
          Hover or focus a folder to inspect archived directory files.
        </p>
        <ThreeDFolder />
      </section>
    </div>
  );
}
