import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllEras,
  getAllEvents,
  getEraBySlug,
  getWebsitesByEra,
} from "@/lib/domain/repository";
import { WebsiteCard } from "@/components/WebsiteCard";
import { getMediaForExhibit } from "@/lib/data/media";
import { HistoricalGallery } from "@/components/media/HistoricalGallery";

export async function generateStaticParams() {
  return getAllEras().map((era) => ({ slug: era.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const era = getEraBySlug(slug);
  if (!era) return { title: "Era Not Found" };
  return {
    title: `${era.title} (${era.periodLabel})`,
    description: era.summary,
  };
}

export default async function EraDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const era = getEraBySlug(slug);
  if (!era) notFound();

  const websites = getWebsitesByEra(era.slug);
  const events = getAllEvents().filter((ev) => ev.eraSlug === era.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-xs font-mono-archival text-[#4A4E54]">
        <Link href="/eras" className="hover:underline">
          Eras
        </Link>{" "}
        / <span className="text-[#16181A]">{era.periodLabel}</span>
      </nav>

      <header className="mt-4 border-b border-[#DEDAD0] pb-8">
        <span className="font-mono-archival text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          {era.periodLabel}
        </span>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          {era.title}
        </h1>
        <p className="mt-4 text-base text-[#4A4E54] max-w-3xl leading-relaxed">
          {era.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {era.hallmarkTechnologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded bg-white border border-[#DEDAD0] font-mono-archival text-xs text-[#16181A]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {(() => {
        const eraMedia = getMediaForExhibit("era", era.slug);
        if (eraMedia.length === 0) return null;
        return (
          <section aria-label="Era Historical Photography" className="mt-8">
            <HistoricalGallery assets={eraMedia} exhibitName={era.title} />
          </section>
        );
      })()}

      <section className="mt-10">
        <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
          Websites from this Era
        </h2>
        {websites.length === 0 ? (
          <p className="mt-4 text-sm text-[#4A4E54]">
            No website exhibits cataloged for this era yet.{" "}
            <Link href="/contribute" className="text-[#0F766E] underline">
              Suggest an exhibit
            </Link>
            .
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((site) => (
              <WebsiteCard key={site.id} site={site} />
            ))}
          </div>
        )}
      </section>

      {events.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#DEDAD0]">
          <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
            Historical Milestones
          </h2>
          <div className="mt-6 space-y-4">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-lg border border-[#DEDAD0] bg-white p-5"
              >
                <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                  {ev.eventDate}
                </span>
                <h3 className="mt-1 font-serif-display text-lg font-semibold text-[#16181A]">
                  {ev.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A4E54]">{ev.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
