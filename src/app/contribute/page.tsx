import Link from "next/link";
import type { Metadata } from "next";
import { EditorialReviewPreview } from "@/components/EditorialReviewPreview";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Submit historical websites, artifacts, or corrections for editorial review.",
};

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
        Preservation &amp; Contribution Portal
      </h1>
      <div className="rounded-lg border border-[#DEDAD0] bg-white p-6 space-y-4">
        <p className="text-sm text-[#4A4E54] leading-relaxed">
          Public authenticated submissions and editorial moderation workflows
          are scheduled for <strong>Phase 2</strong>. All community-submitted
          entries will enter a <code>PENDING_REVIEW</code> queue and require
          source verification before publication.
        </p>
        <Link href="/sources" className="inline-block text-sm font-medium text-[#0F766E] hover:underline">
          Read our verification standards →
        </Link>
      </div>

      <EditorialReviewPreview />
    </div>
  );
}
