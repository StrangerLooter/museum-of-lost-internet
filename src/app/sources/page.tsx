import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sources & Methodology",
  description:
    "Historical verification standards, 7-tier confidence system, Wayback Machine usage, and epistemic labels.",
};

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="border-b border-[#DEDAD0] pb-6">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Archival Standards
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Historical Sources &amp; Methodology
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] leading-relaxed">
          Every exhibit and historical claim in The Museum of Lost Internet is
          grounded in traceable primary or secondary evidence, primarily the{" "}
          <a
            href="https://web.archive.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F766E] underline"
          >
            Internet Archive Wayback Machine
          </a>
          , institutional computing archives, and Wikimedia Commons provenance
          records.
        </p>
      </header>

      <section className="rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-4">
        <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
          7-Tier Evidence &amp; Confidence Classification
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A4E54]">
          <li><strong>VERIFIED FACT</strong>: Directly corroborated by archived captures, official announcements, or primary technical specifications.</li>
          <li><strong>STRONGLY SUPPORTED</strong>: Supported by multiple credible secondary sources, with minor uncertainty noted explicitly.</li>
          <li><strong>REPORTED ACCOUNT</strong>: Reported by a credible journalistic or institutional source without independent primary verification.</li>
          <li><strong>PERSONAL MEMORY</strong>: Attributed individual recollection or community testimony, never presented as institutional fact.</li>
          <li><strong>SPECULATIVE RECONSTRUCTION</strong>: Plausible interpretation or AI-assisted recreation in the Reconstruction Lab; never labeled as an original capture.</li>
          <li><strong>UNKNOWN</strong>: Insufficient evidence exists to state a date or attribution reliably.</li>
          <li><strong>DISPUTED</strong>: Credible sources disagree; both viewpoints and citations are preserved.</li>
        </ul>
      </section>

      <section className="rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-3">
        <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
          Interpreting Wayback Captures &amp; Reporting Corrections
        </h2>
        <p className="text-sm text-[#4A4E54] leading-relaxed">
          A Wayback Machine capture proves that a URL existed at a given timestamp,
          not that every embedded third-party asset is cleared for redistribution.
          Where dates or metrics are uncertain, we display explicit precision
          markers (<code className="font-mono-archival text-xs">DAY</code>,{" "}
          <code className="font-mono-archival text-xs">MONTH</code>,{" "}
          <code className="font-mono-archival text-xs">YEAR</code>,{" "}
          <code className="font-mono-archival text-xs">APPROX</code>). To report
          an error or submit a primary source, use the{" "}
          <Link href="/contribute" className="text-[#0F766E] underline font-medium">
            Contribution Portal
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
