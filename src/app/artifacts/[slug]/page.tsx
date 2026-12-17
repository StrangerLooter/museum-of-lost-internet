import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllArtifacts, getArtifactBySlug } from "@/lib/domain/repository";
import { ArtifactAssemblage } from "@/components/ArtifactAssemblage";

export async function generateStaticParams() {
  return getAllArtifacts().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artifact = getArtifactBySlug(slug);
  if (!artifact) return { title: "Artifact Not Found" };
  return {
    title: artifact.title,
    description: artifact.description,
  };
}

export default async function ArtifactDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artifact = getArtifactBySlug(slug);
  if (!artifact) notFound();

  const related = getAllArtifacts()
    .filter((a) => a.slug !== artifact.slug)
    .slice(0, 3);

  return <ArtifactAssemblage artifact={artifact} relatedArtifacts={related} />;
}
