import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LostWebsite } from "@/lib/domain/types";
import { PreservationBadge } from "./EpistemicBadge";
import { getPrimaryMediaForExhibit } from "@/lib/data/media";
import { ExhibitMediaFigure } from "./media/ExhibitMediaFigure";

export function WebsiteCard({ site }: { site: LostWebsite }) {
  const launchYear = site.launchDate.slice(0, 4);
  const shutdownYear = site.shutdownDate ? site.shutdownDate.slice(0, 4) : "Active";
  const primaryMedia = getPrimaryMediaForExhibit("website", site.slug);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#DEDAD0] bg-white hover:border-[#16181A]/60 transition-all">
      {/* Archival Browser Specimen Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#EDE9DF] bg-[#FAF8F4] px-4 py-2.5">
        <span className="font-mono-archival text-[11px] font-medium text-[#4A4E54]">
          {launchYear}–{shutdownYear}
        </span>
        <PreservationBadge status={site.preservationStatus} />
      </div>

      {primaryMedia && (
        <div className="px-4 pt-4">
          <ExhibitMediaFigure asset={primaryMedia} compact />
        </div>
      )}

      <div className="flex-1 p-5">
        <p className="font-mono-archival text-[11px] text-[#0F766E] truncate">
          {site.originalUrl}
        </p>

        <h3 className="mt-2 font-serif-display text-xl sm:text-2xl font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
          <Link href={`/archive/${site.slug}`} className="focus:outline-none">
            {site.name}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#4A4E54] leading-relaxed line-clamp-3">
          {site.summary}
        </p>
      </div>

      <div className="mx-5 py-3.5 border-t border-[#F0EDE6] flex items-center justify-between text-xs">
        <span className="font-mono-archival text-[11px] uppercase tracking-wider text-[#4A4E54]">
          {site.category}
        </span>
        <Link
          href={`/archive/${site.slug}`}
          className="inline-flex items-center gap-1 font-mono-archival font-semibold text-[#0F766E] hover:underline min-h-[32px]"
        >
          Inspect Exhibit
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
