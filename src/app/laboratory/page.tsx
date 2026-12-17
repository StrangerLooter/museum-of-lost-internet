import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { RECONSTRUCTIONS } from "@/lib/data/reconstructions";

export const metadata: Metadata = {
  title: "Reconstruction Laboratory",
  description:
    "Sandboxed AI-assisted reconstructions of lost web experiences with side-by-side Wayback comparisons.",
};

export default function LaboratoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="border-b border-[#DEDAD0] pb-8">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-100 border border-amber-300 font-mono-archival text-xs font-medium text-amber-950">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Experimental Lab · Strict Sandbox Isolation
        </span>
        <h1 className="mt-4 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          The Reconstruction Laboratory
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] leading-relaxed">
          Experience interactive, AI-assisted recreations of extinct web
          interfaces—rendered inside a sandboxed <code>&lt;iframe&gt;</code>{" "}
          alongside original Wayback Machine references.
        </p>
      </header>

      <section aria-label="Available Reconstructions" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RECONSTRUCTIONS.map((entry) => (
          <Link
            key={entry.slug}
            href={`/laboratory/${entry.slug}`}
            className="group rounded-xl border border-[#DEDAD0] bg-white p-6 hover:border-[#0F766E] transition-colors flex flex-col justify-between"
          >
            <div>
              <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                {entry.eraLabel} · v{entry.version}
              </span>
              <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[#16181A] group-hover:text-[#0F766E]">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
                {entry.methodologyNotes}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 font-mono-archival text-xs font-medium text-[#0F766E]">
              Launch Sandboxed Comparison
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      <section className="rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-4">
        <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
          Five Binding Epistemic &amp; Security Rules
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-[#4A4E54]">
          <li>Never represent an AI reconstruction as an original historical capture.</li>
          <li>Always display a persistent &ldquo;AI-Assisted Reconstruction&rdquo; badge.</li>
          <li>Preserve direct links to original Wayback Machine captures and primary sources.</li>
          <li>Explicitly document which visual or interactive elements are speculative.</li>
          <li>Execute all reconstructed HTML/JS inside <code>&lt;iframe sandbox=&quot;allow-scripts&quot;&gt;</code> without <code>allow-same-origin</code>.</li>
        </ol>
      </section>
    </div>
  );
}
