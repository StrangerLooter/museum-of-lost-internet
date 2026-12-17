import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { getAllCommunities, getCommunityBySlug } from "@/lib/domain/repository";
import { getMediaForExhibit } from "@/lib/data/media";
import { ExhibitMediaFigure } from "@/components/media/ExhibitMediaFigure";

export async function generateStaticParams() {
  return getAllCommunities().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comm = getCommunityBySlug(slug);
  if (!comm) return { title: "Community Not Found" };
  return { title: comm.name, description: comm.summary };
}

export default async function CommunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comm = getCommunityBySlug(slug);
  if (!comm) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-xs font-mono-archival text-[#4A4E54]">
        <Link href="/communities" className="hover:underline">
          Communities
        </Link>{" "}
        / <span className="text-[#16181A]">{comm.name}</span>
      </nav>

      <header className="mt-4 border-b border-[#DEDAD0] pb-8">
        <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
          {comm.platformType} · {comm.activeFromYear}–{comm.activeToYear ?? "Present"}
        </span>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          {comm.name}
        </h1>
        <p className="mt-4 text-base text-[#4A4E54] leading-relaxed">{comm.summary}</p>
      </header>

      {(() => {
        const commMedia = getMediaForExhibit("community", comm.slug);
        if (commMedia.length === 0) return null;
        return (
          <section aria-label="Community Visual Documentation" className="mt-8">
            {commMedia.map((asset) => (
              <ExhibitMediaFigure key={asset.id} asset={asset} priority />
            ))}
          </section>
        );
      })()}

      <section className="mt-8 rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-6">
        <div>
          <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
            Cultural Context
          </h2>
          <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
            {comm.culturalContext}
          </p>
        </div>
        <div>
          <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
            Rituals &amp; Lexicon
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {comm.ritualsAndLexicon.map((term) => (
              <span
                key={term}
                className="px-3 py-1 rounded bg-[#F7F5F0] border border-[#DEDAD0] font-mono-archival text-xs text-[#16181A]"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A]">
            Sources
          </h2>
          <ul className="mt-2 space-y-1 text-xs text-[#4A4E54]">
            {comm.sources.map((src) => (
              <li key={src.id}>
                {src.title} ({src.authorOrPublisher})
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-[#0F766E] hover:underline inline-flex items-center gap-1"
                  >
                    Verify <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
