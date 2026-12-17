import Link from "next/link";
import type { Metadata } from "next";
import { ContributePortal } from "@/components/ContributePortal";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Submit historical websites, artifacts, or corrections for editorial review.",
};

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <header className="border-b border-[#DEDAD0] pb-6">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Preservation &amp; Contribution Portal
        </h1>
        <p className="mt-2 text-sm text-[#4A4E54] max-w-2xl">
          Every community submission enters a mandatory{" "}
          <code>PENDING_REVIEW</code> queue and requires verifiable archival
          sources before publication.{" "}
          <Link href="/sources" className="text-[#0F766E] underline">
            Read verification standards
          </Link>
          .
        </p>
      </header>

      <ContributePortal />
    </div>
  );
}
