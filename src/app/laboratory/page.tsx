import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Reconstruction Laboratory",
  description:
    "Phase 3 experimental laboratory for sandboxed AI-assisted reconstructions of lost web experiences.",
};

export default function LaboratoryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-100 border border-amber-300 font-mono-archival text-xs font-medium text-amber-950">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Phase 3 Module · Strict Sandbox Isolation
        </span>
        <h1 className="mt-4 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          The Reconstruction Laboratory
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] leading-relaxed">
          The Reconstruction Laboratory will allow visitors to experience
          AI-assisted recreations of extinct interactive interfaces—rendered
          inside a dedicated, cookieless cross-origin sandbox domain alongside
          original Wayback captures.
        </p>
      </header>

      <section className="mt-8 rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-4">
        <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
          Five Binding Epistemic &amp; Security Rules
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-[#4A4E54]">
          <li>Never represent an AI reconstruction as an original historical capture.</li>
          <li>Always display a persistent &ldquo;AI-Assisted Reconstruction&rdquo; badge.</li>
          <li>Preserve direct links to original Wayback Machine captures and primary sources.</li>
          <li>Explicitly document which visual or interactive elements are speculative.</li>
          <li>Execute all reconstructed HTML/JS inside a cross-origin <code>&lt;iframe sandbox=&quot;allow-scripts&quot;&gt;</code> without <code>allow-same-origin</code>.</li>
        </ol>
        <div className="pt-4">
          <Link href="/archive" className="text-sm font-medium text-[#0F766E] hover:underline">
            ← Return to Verified Lost Websites Archive
          </Link>
        </div>
      </section>
    </div>
  );
}
