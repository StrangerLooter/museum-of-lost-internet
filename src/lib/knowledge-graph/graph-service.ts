import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllEvents,
  getAllWebsites,
} from "@/lib/domain/repository";
import { HISTORICAL_RELATIONSHIPS } from "@/lib/data/knowledge-graph";
import { assertDatabaseReadyForMode } from "@/lib/env";

export type GraphNodeKind = "website" | "artifact" | "community" | "era" | "event";

export interface GraphNode {
  id: string;
  slug: string;
  label: string;
  kind: GraphNodeKind;
  periodLabel: string;
  href: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  fromSlug: string;
  toSlug: string;
  relationshipType: string;
  evidenceSummary: string;
  sourceUrl: string;
}

export interface KnowledgeGraphPayload {
  nodes: GraphNode[];
  edges: GraphEdge[];
  relationshipTypes: string[];
  boundedDepth: number;
  maxNodes: number;
  truncated: boolean;
}

export function queryKnowledgeGraph(params?: {
  focusSlug?: string;
  relationshipType?: string;
  depth?: number;
  maxNodes?: number;
}): KnowledgeGraphPayload {
  const dbCheck = assertDatabaseReadyForMode();
  if (!dbCheck.ok) {
    throw new Error(dbCheck.reason);
  }

  const depth = Math.min(2, Math.max(1, params?.depth ?? 1));
  const maxNodes = Math.min(32, Math.max(4, params?.maxNodes ?? 24));

  const nodeMap = new Map<string, Omit<GraphNode, "x" | "y">>();

  for (const w of getAllWebsites()) {
    nodeMap.set(w.slug, {
      id: w.id,
      slug: w.slug,
      label: w.name,
      kind: "website",
      periodLabel: `${w.launchDate.slice(0, 4)}–${w.shutdownDate?.slice(0, 4) ?? "Active"}`,
      href: `/archive/${w.slug}`,
    });
  }
  for (const a of getAllArtifacts()) {
    nodeMap.set(a.slug, {
      id: a.id,
      slug: a.slug,
      label: a.title,
      kind: "artifact",
      periodLabel: `c. ${a.createdYear}`,
      href: `/artifacts/${a.slug}`,
    });
  }
  for (const c of getAllCommunities()) {
    nodeMap.set(c.slug, {
      id: c.id,
      slug: c.slug,
      label: c.name,
      kind: "community",
      periodLabel: `${c.activeFromYear}–${c.activeToYear ?? "Present"}`,
      href: `/communities/${c.slug}`,
    });
  }
  for (const e of getAllEras()) {
    nodeMap.set(e.slug, {
      id: e.id,
      slug: e.slug,
      label: e.title,
      kind: "era",
      periodLabel: e.periodLabel,
      href: `/eras/${e.slug}`,
    });
  }
  for (const ev of getAllEvents()) {
    nodeMap.set(ev.slug, {
      id: ev.id,
      slug: ev.slug,
      label: ev.title,
      kind: "event",
      periodLabel: ev.eventDate,
      href: `/timeline#${ev.eraSlug}`,
    });
  }

  // Collect verified edges
  const allEdges: GraphEdge[] = [...HISTORICAL_RELATIONSHIPS];
  for (const a of getAllArtifacts()) {
    if (a.websiteSlug && nodeMap.has(a.websiteSlug)) {
      allEdges.push({
        id: `edge-art-${a.slug}`,
        fromSlug: a.slug,
        toSlug: a.websiteSlug,
        relationshipType: "PRODUCED_ARTIFACT",
        evidenceSummary: `${a.title} originated on or was popularized by ${a.websiteName ?? a.websiteSlug}.`,
        sourceUrl: a.sources[0]?.url ?? "https://web.archive.org/",
      });
    }
  }
  for (const ev of getAllEvents()) {
    for (const wSlug of ev.relatedWebsiteSlugs) {
      if (nodeMap.has(wSlug)) {
        allEdges.push({
          id: `edge-ev-${ev.slug}-${wSlug}`,
          fromSlug: wSlug,
          toSlug: ev.slug,
          relationshipType: "PARTICIPATED_IN_EVENT",
          evidenceSummary: `${ev.title} (${ev.eventDate}).`,
          sourceUrl: "https://web.archive.org/",
        });
      }
    }
  }

  const relationshipTypes = Array.from(
    new Set(allEdges.map((e) => e.relationshipType))
  ).sort();

  const filteredEdges = params?.relationshipType
    ? allEdges.filter((e) => e.relationshipType === params.relationshipType)
    : allEdges;

  // Bounded BFS from focusSlug (or connected subgraph)
  const selectedSlugs = new Set<string>();
  if (params?.focusSlug && nodeMap.has(params.focusSlug)) {
    selectedSlugs.add(params.focusSlug);
    let frontier = [params.focusSlug];
    for (let d = 0; d < depth; d += 1) {
      const next: string[] = [];
      for (const cur of frontier) {
        for (const edge of filteredEdges) {
          const neighbor =
            edge.fromSlug === cur
              ? edge.toSlug
              : edge.toSlug === cur
              ? edge.fromSlug
              : null;
          if (neighbor && nodeMap.has(neighbor) && !selectedSlugs.has(neighbor)) {
            if (selectedSlugs.size < maxNodes) {
              selectedSlugs.add(neighbor);
              next.push(neighbor);
            }
          }
        }
      }
      frontier = next;
    }
  } else {
    for (const edge of filteredEdges) {
      if (selectedSlugs.size < maxNodes && nodeMap.has(edge.fromSlug)) {
        selectedSlugs.add(edge.fromSlug);
      }
      if (selectedSlugs.size < maxNodes && nodeMap.has(edge.toSlug)) {
        selectedSlugs.add(edge.toSlug);
      }
    }
  }

  const selectedList = Array.from(selectedSlugs);
  const cx = 420;
  const cy = 240;
  const nodes: GraphNode[] = selectedList.map((slug, idx) => {
    const base = nodeMap.get(slug)!;
    const isFocus = params?.focusSlug === slug;
    const angle = (idx / Math.max(1, selectedList.length)) * Math.PI * 2;
    const rx = isFocus ? 0 : 185 + (idx % 3) * 45;
    const ry = isFocus ? 0 : 125 + (idx % 2) * 40;
    return {
      ...base,
      x: Math.round(cx + Math.cos(angle) * rx),
      y: Math.round(cy + Math.sin(angle) * ry),
    };
  });

  const activeEdges = filteredEdges.filter(
    (e) => selectedSlugs.has(e.fromSlug) && selectedSlugs.has(e.toSlug)
  );

  return {
    nodes,
    edges: activeEdges,
    relationshipTypes,
    boundedDepth: depth,
    maxNodes,
    truncated: selectedSlugs.size >= maxNodes,
  };
}
