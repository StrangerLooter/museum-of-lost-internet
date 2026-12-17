import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service & Takedowns" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-4">
      <h1 className="font-serif-display text-3xl font-semibold text-[#16181A]">
        Terms of Service &amp; Copyright Takedowns
      </h1>
      <p className="text-sm text-[#4A4E54] leading-relaxed">
        Historical metadata and curated screenshots are presented for
        educational and archival preservation purposes with attribution and links
        to original Internet Archive captures. Rights holders may request
        correction or removal of any exhibit via our editorial takedown process.
      </p>
    </div>
  );
}
