import Link from "next/link";
import { Clock } from "lucide-react";
import type { HistoricalEvent } from "@/lib/domain/types";
import { EditorialSectionHeader } from "./EditorialSectionHeader";

export function TimeMachinePreviewSection({ events }: { events: HistoricalEvent[] }) {
  return (
    <section className="border-t border-[#DEDAD0] bg-[#EFECE4]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <EditorialSectionHeader
          eyebrow="Chronological Index"
          title="Rewind the Internet."
          subtitle="Key technical releases, platform foundations, and sunset dates across the open web."
          href="/timeline"
          linkLabel="Open Time Machine"
        />

        <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.slice(0, 6).map((ev) => (
            <li
              key={ev.id}
              className="rounded-lg border border-[#DEDAD0] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-archival text-xs text-[#0F766E] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {ev.eventDate}
                  </span>
                  <span className="text-[#4A4E54]">{ev.year}</span>
                </div>
                <h3 className="mt-3 font-serif-display text-lg font-semibold text-[#16181A]">
                  {ev.title}
                </h3>
                <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed">
                  {ev.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F0EDE6] flex items-center justify-between text-xs font-mono-archival">
                <span className="text-[#4A4E54] truncate max-w-[65%]">
                  {ev.technologies.slice(0, 2).join(" · ")}
                </span>
                <Link
                  href={`/timeline#${ev.eraSlug}`}
                  className="text-[#0F766E] font-semibold hover:underline"
                >
                  Inspect →
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
