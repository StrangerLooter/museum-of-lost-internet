import Link from "next/link";
import { FlaskConical, ShieldAlert, Users } from "lucide-react";
import type { ForgottenCommunity } from "@/lib/domain/types";
import type { ReconstructionEntry } from "@/lib/data/reconstructions";

export function CommunitiesAndLabSection({
  communities,
  reconstructions,
}: {
  communities: ForgottenCommunity[];
  reconstructions: ReconstructionEntry[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Forgotten Communities */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border-b border-[#DEDAD0] pb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
                Social Folklore
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                Forgotten Communities
              </h2>
            </div>
            <Link
              href="/communities"
              className="min-h-[44px] inline-flex items-center font-mono-archival text-xs font-semibold text-[#0F766E] hover:underline"
            >
              All Communities →
            </Link>
          </div>

          <div className="space-y-4">
            {communities.map((comm) => (
              <Link
                key={comm.id}
                href={`/communities/${comm.slug}`}
                className="group block rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/60 transition-colors"
              >
                <div className="flex items-center justify-between font-mono-archival text-xs text-[#4A4E54]">
                  <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-semibold">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {comm.platformType}
                  </span>
                  <span>
                    {comm.activeFromYear}–{comm.activeToYear ?? "Present"}
                  </span>
                </div>
                <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#16181A] group-hover:text-[#0F766E]">
                  {comm.name}
                </h3>
                <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed">
                  {comm.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {comm.ritualsAndLexicon.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#F7F5F0] border border-[#DEDAD0] px-2 py-0.5 font-mono-archival text-[10px] text-[#4A4E54]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Digital Reconstruction Laboratory */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border-b border-[#DEDAD0] pb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-archival text-xs uppercase tracking-widest text-[#B45309] font-semibold">
                Experimental Preservation
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-[#16181A]">
                What If You Could Visit Again?
              </h2>
            </div>
            <Link
              href="/laboratory"
              className="min-h-[44px] inline-flex items-center font-mono-archival text-xs font-semibold text-[#0F766E] hover:underline"
            >
              Open Lab →
            </Link>
          </div>

          <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-4 flex items-start gap-3 text-xs text-amber-950">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#B45309] mt-0.5" aria-hidden="true" />
            <p>
              <strong>Epistemic &amp; Sandbox Guarantee:</strong> Reconstructions
              are clearly labeled speculative recreations—never original captures—and
              never execute untrusted HTML on the main museum origin.
            </p>
          </div>

          <div className="space-y-4">
            {reconstructions.map((rec) => (
              <Link
                key={rec.slug}
                href={`/laboratory/${rec.slug}`}
                className="group block rounded-lg border border-[#DEDAD0] bg-white p-5 hover:border-[#16181A]/60 transition-colors"
              >
                <div className="flex items-center justify-between font-mono-archival text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#B45309] font-semibold">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    AI-Assisted Reconstruction · v{rec.version}
                  </span>
                  <span className="text-[#4A4E54]">{rec.eraLabel}</span>
                </div>
                <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#16181A] group-hover:text-[#0F766E]">
                  {rec.title}
                </h3>
                <p className="mt-2 text-xs text-[#4A4E54] leading-relaxed">
                  {rec.methodologyNotes}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
