import Link from "next/link";
import { Search, Archive } from "lucide-react";

const NAV_ITEMS = [
  { href: "/museum", label: "Explore" },
  { href: "/timeline", label: "Time Machine" },
  { href: "/archive", label: "Archive" },
  { href: "/artifacts", label: "Artifacts" },
  { href: "/laboratory", label: "Lab" },
];

export function MuseumHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#DEDAD0] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[68px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-h-[44px] py-1 text-[#16181A] hover:opacity-80 transition-opacity"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#16181A]/20 bg-white">
              <Archive className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif-display text-lg font-semibold tracking-tight">
                Museum of Lost Internet
              </span>
              <span className="font-mono-archival text-[10px] uppercase tracking-widest text-[#4A4E54]">
                Digital Preservation Archive
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[44px] inline-flex items-center px-3.5 py-2 text-sm font-medium text-[#16181A] rounded-md hover:bg-[#EAE6DC] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              aria-label="Search the museum archive"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-3 rounded-md border border-[#DEDAD0] bg-white text-sm font-medium text-[#16181A] hover:border-[#16181A]/40 transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </Link>
            <Link
              href="/contribute"
              className="hidden sm:inline-flex min-h-[44px] items-center px-4 rounded-md bg-[#16181A] text-sm font-medium text-[#F7F5F0] hover:bg-[#2C3035] transition-colors"
            >
              Contribute
            </Link>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden items-center gap-1 overflow-x-auto pb-2 -mx-1 px-1"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-[44px] shrink-0 inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#16181A] rounded-md hover:bg-[#EAE6DC]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contribute"
            className="min-h-[44px] shrink-0 inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#0F766E] rounded-md hover:bg-[#EAE6DC]"
          >
            Contribute
          </Link>
        </nav>
      </div>
    </header>
  );
}
