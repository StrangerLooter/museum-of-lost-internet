import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { getAllArtifacts, getArtifactBySlug } from "@/lib/domain/repository";
import { EpistemicBadge } from "@/components/EpistemicBadge";

export async function generateStaticParams() {
  return getAllArtifacts().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artifact = getArtifactBySlug(slug);
  if (!artifact) return { title: "Artifact Not Found" };
  return {
    title: artifact.title,
    description: artifact.description,
  };
}

export default async function ArtifactDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artifact = getArtifactBySlug(slug);
  if (!artifact) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-xs font-mono-archival text-[#4A4E54]">
        <Link href="/artifacts" className="hover:underline">
          Artifacts
        </Link>{" "}
        / <span className="text-[#16181A]">{artifact.title}</span>
      </nav>

      <header className="mt-4 border-b border-[#DEDAD0] pb-8">
        <EpistemicBadge type={artifact.epistemicType} />
        <h1 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          {artifact.title}
        </h1>
        <p className="mt-2 font-mono-archival text-xs text-[#4A4E54]">
          Year: c. {artifact.createdYear} · Format: {artifact.mimeType}
          {artifact.dimensions ? ` · Dimensions: ${artifact.dimensions}` : ""}
        </p>
      </header>

      <div className="mt-8 space-y-6">
        <section className="rounded-lg border border-[#DEDAD0] bg-white p-6">
          <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
            Artifact Description
          </h2>
          <p className="mt-2 text-base text-[#16181A]/90 leading-relaxed">
            {artifact.description}
          </p>
          <h3 className="mt-6 font-serif-display text-xl font-semibold text-[#16181A]">
            Historical Context
          </h3>
          <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
            {artifact.historicalContext}
          </p>
        </section>

        <section className="rounded-lg border border-[#DEDAD0] bg-white p-6">
          <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A]">
            Provenance &amp; Attribution
          </h2>
          <p className="mt-2 text-sm text-[#4A4E54]">
            Attribution: <strong className="text-[#16181A]">{artifact.attribution}</strong>
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#4A4E54]">
            {artifact.sources.map((src) => (
              <li key={src.id}>
                {src.title} ({src.authorOrPublisher})
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-[#0F766E] hover:underline inline-flex items-center gap-1"
                  >
                    Source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
          {artifact.websiteSlug && (
            <div className="mt-4 pt-4 border-t border-[#F0EDE6]">
              <Link
                href={`/archive/${artifact.websiteSlug}`}
                className="text-sm font-medium text-[#0F766E] hover:underline"
              >
                View Parent Website Exhibit: {artifact.websiteName} →
              </Link>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
