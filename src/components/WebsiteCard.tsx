import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LostWebsite } from "@/lib/domain/types";
import { PreservationBadge } from "./EpistemicBadge";

export function WebsiteCard({ site }: { site: LostWebsite }) {
  const launchYear = site.launchDate.slice(0, 4);
  const shutdownYear = site.shutdownDate ? site.shutdownDate.slice(0, 4) : "Active";

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/50 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono-archival text-xs text-[#4A4E54]">
            {launchYear}–{shutdownYear}
          </span>
          <PreservationBadge status={site.preservationStatus} />
        </div>

        <h3 className="mt-3 font-serif-display text-xl font-semibold text-[#16181A] group-hover:text-[#0F766E] transition-colors">
          <Link href={`/archive/${site.slug}`} className="focus:outline-none">
            {site.name}
          </Link>
        </h3>

        <p className="mt-1 font-mono-archival text-xs text-[#4A4E54] truncate">
          {site.originalUrl}
        </p>

        <p className="mt-3 text-sm text-[#4A4E54] leading-relaxed line-clamp-3">
          {site.summary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex items-center justify-between text-xs">
        <span className="font-medium text-[#16181A]">{site.category}</span>
        <Link
          href={`/archive/${site.slug}`}
          className="inline-flex items-center gap-1 font-mono-archival font-medium text-[#0F766E] hover:underline min-h-[32px]"
        >
          Inspect Exhibit
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
