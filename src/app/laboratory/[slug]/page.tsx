import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  RECONSTRUCTIONS,
  getReconstructionBySlug,
} from "@/lib/data/reconstructions";
import { ReconstructionViewer } from "@/components/ReconstructionViewer";

export async function generateStaticParams() {
  return RECONSTRUCTIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getReconstructionBySlug(slug);
  if (!entry) return { title: "Reconstruction Not Found" };
  return {
    title: entry.title,
    description: entry.methodologyNotes,
  };
}

export default async function ReconstructionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getReconstructionBySlug(slug);
  if (!entry) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-mono-archival text-[#4A4E54]">
        <Link href="/laboratory" className="hover:underline">
          Reconstruction Laboratory
        </Link>{" "}
        / <span className="text-[#16181A]">{entry.title}</span>
      </nav>

      <header className="border-b border-[#DEDAD0] pb-6">
        <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
          {entry.eraLabel} · Version {entry.version}
        </span>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          {entry.title}
        </h1>
      </header>

      <ReconstructionViewer entry={entry} />
    </div>
  );
}
