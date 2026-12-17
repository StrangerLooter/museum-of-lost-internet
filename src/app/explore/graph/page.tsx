import type { Metadata } from "next";
import { queryKnowledgeGraph } from "@/lib/knowledge-graph/graph-service";
import { KnowledgeGraphExplorer } from "@/components/knowledge-graph/KnowledgeGraphExplorer";

export const metadata: Metadata = {
  title: "Historical Knowledge Graph",
  description:
    "Explore evidence-backed historical relationships connecting lost websites, artifacts, communities, and internet milestones.",
};

export default function KnowledgeGraphPage() {
  const initialGraph = queryKnowledgeGraph({ depth: 2, maxNodes: 24 });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="border-b border-[#DEDAD0] pb-6">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Interconnected Archive
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Historical Knowledge Graph
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-3xl">
          Inspect how discontinued platforms, digital artifacts, communities, and
          technical milestones influenced each other—every edge backed by cited
          archival evidence.
        </p>
      </header>

      <KnowledgeGraphExplorer initialGraph={initialGraph} />
    </div>
  );
}
