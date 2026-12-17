import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sources & Methodology",
  description: "Historical verification standards, Wayback Machine usage, and epistemic labels.",
};

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
        Historical Sources &amp; Methodology
      </h1>
      <p className="text-base text-[#4A4E54] leading-relaxed">
        Every exhibit in The Museum of Lost Internet is grounded in verifiable
        primary or secondary sources, primarily the{" "}
        <a
          href="https://web.archive.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0F766E] underline"
        >
          Internet Archive Wayback Machine
        </a>{" "}
        and documented historical records.
      </p>
      <section className="rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-3">
        <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
          Epistemic Classification System
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A4E54]">
          <li><strong>Verified Capture / Fact</strong>: Directly corroborated by archived captures or primary documentation.</li>
          <li><strong>Historical Context</strong>: Editorial synthesis of documented cultural impact.</li>
          <li><strong>Community Contributed</strong>: Submitted by users and verified by human editors.</li>
          <li><strong>AI Reconstruction (Speculative)</strong>: Recreated from historical evidence; never presented as an original capture.</li>
        </ul>
      </section>
    </div>
  );
}
