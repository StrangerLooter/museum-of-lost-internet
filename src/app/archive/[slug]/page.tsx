import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, ShieldCheck } from "lucide-react";
import {
  getAllWebsites,
  getEraBySlug,
  getWebsiteBySlug,
} from "@/lib/domain/repository";
import { EpistemicBadge, PreservationBadge } from "@/components/EpistemicBadge";
import { getMediaForExhibit } from "@/lib/data/media";
import { HistoricalGallery } from "@/components/media/HistoricalGallery";
import {
  getClaimsForExhibit,
  getRelationshipsForExhibit,
} from "@/lib/data/knowledge-graph";

export async function generateStaticParams() {
  return getAllWebsites().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) return { title: "Website Not Found" };
  return {
    title: site.name,
    description: site.summary,
  };
}

export default async function WebsiteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) notFound();

  const eras = site.eraSlugs
    .map((s) => getEraBySlug(s))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-xs font-mono-archival text-[#4A4E54]">
        <Link href="/archive" className="hover:underline">
          Archive
        </Link>{" "}
        / <span className="text-[#16181A]">{site.name}</span>
      </nav>

      <header className="mt-4 border-b border-[#DEDAD0] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <PreservationBadge status={site.preservationStatus} />
          <EpistemicBadge type={site.epistemicType} />
        </div>

        <h1 className="mt-4 font-serif-display text-3xl sm:text-5xl font-semibold text-[#16181A]">
          {site.name}
        </h1>
        <p className="mt-2 font-mono-archival text-sm text-[#4A4E54]">
          Original URL: <span className="text-[#16181A]">{site.originalUrl}</span>
        </p>

        <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border border-[#DEDAD0] bg-white p-4 text-sm">
          <div>
            <dt className="font-mono-archival text-[11px] uppercase text-[#4A4E54]">
              Launched
            </dt>
            <dd className="mt-1 font-mono-archival font-medium text-[#16181A]">
              {site.launchDate} ({site.launchDatePrecision})
            </dd>
          </div>
          <div>
            <dt className="font-mono-archival text-[11px] uppercase text-[#4A4E54]">
              Shutdown
            </dt>
            <dd className="mt-1 font-mono-archival font-medium text-[#16181A]">
              {site.shutdownDate
                ? `${site.shutdownDate} (${site.shutdownDatePrecision})`
                : "Unknown"}
            </dd>
          </div>
          <div>
            <dt className="font-mono-archival text-[11px] uppercase text-[#4A4E54]">
              Operator
            </dt>
            <dd className="mt-1 font-medium text-[#16181A]">
              {site.organizationName}
            </dd>
          </div>
          <div>
            <dt className="font-mono-archival text-[11px] uppercase text-[#4A4E54]">
              Last Verified
            </dt>
            <dd className="mt-1 font-mono-archival font-medium text-[#16181A]">
              {site.lastVerifiedAt}
            </dd>
          </div>
        </dl>
      </header>

      {/* Verified Visual Records */}
      {(() => {
        const mediaItems = getMediaForExhibit("website", site.slug);
        return (
          <section aria-labelledby="visual-records-heading" className="mt-8">
            <h2
              id="visual-records-heading"
              className="font-serif-display text-xl font-semibold text-[#16181A] mb-4"
            >
              Verified Visual Records
            </h2>
            {mediaItems.length > 0 ? (
              <HistoricalGallery assets={mediaItems} exhibitName={site.name} />
            ) : (
              <HistoricalGallery
                assets={[]}
                exhibitName={site.name}
                emptyNotice={`No permissively licensed local visual capture is currently published for ${site.name}. Use the verified Wayback Machine captures below to inspect historical snapshots.`}
              />
            )}
          </section>
        );
      })()}

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Historical Overview
            </h2>
            <p className="mt-3 text-base text-[#16181A]/90 leading-relaxed">
              {site.summary}
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Cultural Significance
            </h2>
            <p className="mt-3 text-base text-[#4A4E54] leading-relaxed">
              {site.culturalSignificance}
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Design &amp; Visual Language
            </h2>
            <p className="mt-3 text-sm text-[#4A4E54] leading-relaxed rounded-lg border border-[#DEDAD0] bg-white p-4">
              {site.visualLanguage}
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
              Notable Features
            </h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-[#4A4E54]">
              {site.notableFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </section>

          {/* Verified Claims & Evidence */}
          {(() => {
            const claims = getClaimsForExhibit(site.slug);
            const relationships = getRelationshipsForExhibit(site.slug);
            return (
              <>
                {claims.length > 0 && (
                  <section aria-labelledby="claims-heading">
                    <h2
                      id="claims-heading"
                      className="font-serif-display text-2xl font-semibold text-[#16181A]"
                    >
                      Verified Claims &amp; Evidence
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {claims.map((claim) => (
                        <li
                          key={claim.id}
                          className="rounded-lg border border-[#DEDAD0] bg-white p-4 text-sm space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival text-[11px]">
                            <span className="rounded border border-teal-200 bg-teal-50 px-2 py-0.5 font-semibold text-[#0F766E]">
                              {claim.confidence.replace(/_/g, " ")}
                            </span>
                            <span className="text-[#4A4E54]">
                              Accessed {claim.accessedAt}
                            </span>
                          </div>
                          <p className="text-[#16181A] leading-relaxed">
                            {claim.claimText}
                          </p>
                          {claim.uncertaintyNote && (
                            <p className="rounded bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-950">
                              <strong>Uncertainty note:</strong> {claim.uncertaintyNote}
                            </p>
                          )}
                          <a
                            href={claim.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-archival text-xs text-[#0F766E] hover:underline"
                          >
                            {claim.sourceTitle}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {relationships.length > 0 && (
                  <section aria-labelledby="relationships-heading">
                    <h2
                      id="relationships-heading"
                      className="font-serif-display text-2xl font-semibold text-[#16181A]"
                    >
                      Documented Historical Relationships
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {relationships.map((rel) => (
                        <li
                          key={rel.id}
                          className="rounded-lg border border-[#DEDAD0] bg-[#FAF8F4] p-4 text-xs space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-archival">
                            <span className="font-semibold text-[#0F766E]">
                              {rel.relationshipType.replace(/_/g, " ")}
                            </span>
                            {rel.toHref && (
                              <Link
                                href={rel.toHref}
                                className="font-semibold text-[#16181A] underline underline-offset-4 hover:text-[#0F766E]"
                              >
                                {rel.fromLabel} → {rel.toLabel}
                              </Link>
                            )}
                          </div>
                          <p className="text-[#4A4E54] leading-relaxed">
                            {rel.evidenceSummary}
                          </p>
                          <a
                            href={rel.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-archival text-[#0F766E] hover:underline"
                          >
                            {rel.sourceTitle}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            );
          })()}
        </div>

        {/* Provenance & Captures Sidebar */}
        <aside className="space-y-6">
          <section className="rounded-lg border border-[#DEDAD0] bg-white p-5">
            <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A] flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              Wayback Machine Captures
            </h2>
            <ul className="mt-4 space-y-3">
              {site.captures.map((cap) => (
                <li
                  key={cap.id}
                  className="rounded border border-[#F0EDE6] bg-[#F7F5F0] p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-mono-archival">
                    <span className="font-semibold text-[#16181A]">
                      {cap.displayDate}
                    </span>
                    <span className="text-[#0F766E]">HTTP {cap.httpStatus}</span>
                  </div>
                  <a
                    href={cap.waybackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
                  >
                    Open Archived Snapshot
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-[#DEDAD0] bg-white p-5">
            <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A]">
              Sources &amp; Citations
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs text-[#4A4E54]">
              {site.sources.map((src) => (
                <li key={src.id}>
                  <p className="font-medium text-[#16181A]">{src.title}</p>
                  <p>{src.authorOrPublisher} · Accessed {src.accessedAt}</p>
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F766E] hover:underline inline-flex items-center gap-1 mt-0.5"
                    >
                      Verify Source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-[#DEDAD0] bg-white p-5">
            <h2 className="font-mono-archival text-xs uppercase tracking-wider font-semibold text-[#16181A]">
              Eras &amp; Technologies
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {eras.map((era) => (
                <Link
                  key={era.id}
                  href={`/eras/${era.slug}`}
                  className="px-2.5 py-1 rounded bg-[#F7F5F0] border border-[#DEDAD0] text-xs font-mono-archival text-[#0F766E] hover:underline"
                >
                  {era.periodLabel}
                </Link>
              ))}
              {site.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#F7F5F0] border border-[#DEDAD0] text-xs font-mono-archival text-[#4A4E54]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}
