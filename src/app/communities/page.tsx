import Link from "next/link";
import type { Metadata } from "next";
import { getAllCommunities } from "@/lib/domain/repository";
import { RetroGuestbook } from "@/components/RetroGuestbook";

export const metadata: Metadata = {
  title: "Forgotten Communities",
  description: "Historical online communities, BBSs, Usenet newsgroups, and WebRings.",
};

export default function CommunitiesPage() {
  const communities = getAllCommunities();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Cultural Context
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Forgotten Communities
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Preserving the rituals, lexicon, and social structures of early
          networked communities.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {communities.map((c) => (
          <Link
            key={c.id}
            href={`/communities/${c.slug}`}
            className="group rounded-lg border border-[#DEDAD0] bg-white p-6 hover:border-[#0D9488] transition-colors"
          >
            <div className="flex items-center justify-between font-mono-archival text-xs text-[#4A4E54]">
              <span className="text-[#0F766E] font-semibold">{c.platformType}</span>
              <span>
                {c.activeFromYear}–{c.activeToYear ?? "Present"}
              </span>
            </div>
            <h2 className="mt-3 font-serif-display text-2xl font-semibold text-[#16181A] group-hover:text-[#0F766E]">
              {c.name}
            </h2>
            <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">{c.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.ritualsAndLexicon.map((term) => (
                <span
                  key={term}
                  className="px-2 py-0.5 rounded bg-[#F7F5F0] border border-[#DEDAD0] font-mono-archival text-[11px] text-[#4A4E54]"
                >
                  {term}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <RetroGuestbook />
    </div>
  );
}
