import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllEvents,
  getAllWebsites,
} from "@/lib/domain/repository";
import { buildEraNodes, computeExhibitPosition } from "./era-layout";
import { getPrimaryMediaForExhibit } from "@/lib/data/media";
import { HISTORICAL_RELATIONSHIPS } from "@/lib/data/knowledge-graph";
import type {
  UniverseConnection,
  UniverseEraNode,
  UniverseEventItem,
  UniverseExhibit,
} from "./types";

export interface UniverseDataset {
  eraNodes: UniverseEraNode[];
  exhibits: UniverseExhibit[];
  connections: UniverseConnection[];
  events: UniverseEventItem[];
}

/**
 * Normalizes existing museum domain records into typed 3D universe exhibits,
 * deterministic sector positions, and verified historical relationship links.
 */
export function buildUniverseDataset(): UniverseDataset {
  const eras = getAllEras();
  const websites = getAllWebsites();
  const artifacts = getAllArtifacts();
  const communities = getAllCommunities();
  const rawEvents = getAllEvents();

  const eraMap = new Map(eras.map((e) => [e.slug, e]));

  type RawItem = Omit<UniverseExhibit, "position">;
  const rawItems: RawItem[] = [];

  for (const site of websites) {
    const primaryEraSlug = site.eraSlugs[0] ?? eras[0]?.slug ?? "";
    const era = eraMap.get(primaryEraSlug);
    const launchYear = Number(site.launchDate.slice(0, 4)) || 1995;
    const shutdownLabel = site.shutdownDate
      ? site.shutdownDate.slice(0, 4)
      : site.shutdownDatePrecision === "UNKNOWN"
      ? "Active / Unknown"
      : "Unknown";

    const media = getPrimaryMediaForExhibit("website", site.slug);
    rawItems.push({
      id: site.id,
      slug: site.slug,
      kind: "website",
      name: site.name,
      subtitle: site.category,
      eraSlug: primaryEraSlug,
      eraLabel: era?.periodLabel ?? primaryEraSlug,
      year: launchYear,
      dateLabel: `${site.launchDate.slice(0, 4)}–${shutdownLabel}`,
      originalUrl: site.originalUrl,
      summary: site.summary,
      culturalSignificance: site.culturalSignificance,
      preservationStatus: site.preservationStatus,
      epistemicType: site.epistemicType,
      href: `/archive/${site.slug}`,
      thumbnailUrl: media?.publicUrl ?? undefined,
      thumbnailAlt: media?.alt,
      thumbnailLicense: media?.license,
      captures: site.captures,
      sources: site.sources,
      relatedSlugs: [],
      isLandmark: true,
    });
  }

  for (const art of artifacts) {
    const era = eraMap.get(art.eraSlug);
    rawItems.push({
      id: art.id,
      slug: art.slug,
      kind: "artifact",
      name: art.title,
      subtitle: `Artifact · ${art.artifactType}`,
      eraSlug: art.eraSlug,
      eraLabel: era?.periodLabel ?? art.eraSlug,
      year: art.createdYear,
      dateLabel: `c. ${art.createdYear}`,
      summary: art.description,
      culturalSignificance: art.historicalContext,
      epistemicType: art.epistemicType,
      href: `/artifacts/${art.slug}`,
      captures: [],
      sources: art.sources,
      relatedSlugs: art.websiteSlug ? [art.websiteSlug] : [],
      isLandmark: false,
    });
  }

  for (const comm of communities) {
    const era = eraMap.get(comm.eraSlug);
    rawItems.push({
      id: comm.id,
      slug: comm.slug,
      kind: "community",
      name: comm.name,
      subtitle: comm.platformType,
      eraSlug: comm.eraSlug,
      eraLabel: era?.periodLabel ?? comm.eraSlug,
      year: comm.activeFromYear,
      dateLabel: `${comm.activeFromYear}–${comm.activeToYear ?? "Present"}`,
      summary: comm.summary,
      culturalSignificance: comm.culturalContext,
      epistemicType: "VERIFIED_FACT",
      href: `/communities/${comm.slug}`,
      captures: [],
      sources: comm.sources,
      relatedSlugs: [],
      isLandmark: false,
    });
  }

  const countsByEra: Record<string, number> = {};
  for (const item of rawItems) {
    countsByEra[item.eraSlug] = (countsByEra[item.eraSlug] ?? 0) + 1;
  }

  const eraNodes = buildEraNodes(eras, countsByEra);
  const eraNodeMap = new Map(eraNodes.map((n) => [n.era.slug, n]));

  const seenInEra: Record<string, number> = {};
  const exhibits: UniverseExhibit[] = rawItems.map((item) => {
    const node = eraNodeMap.get(item.eraSlug) ?? eraNodes[0];
    const idx = seenInEra[item.eraSlug] ?? 0;
    seenInEra[item.eraSlug] = idx + 1;
    const total = countsByEra[item.eraSlug] ?? 1;
    return {
      ...item,
      position: computeExhibitPosition(item.slug, node, idx, total),
    };
  });

  // Build verified relationships (artifact -> parent website, event -> related websites)
  const exhibitBySlug = new Map(exhibits.map((ex) => [ex.slug, ex]));
  const connections: UniverseConnection[] = [];

  for (const ex of exhibits) {
    for (const relSlug of ex.relatedSlugs) {
      const target = exhibitBySlug.get(relSlug);
      if (target) {
        connections.push({
          id: `${ex.id}->${target.id}`,
          fromId: ex.id,
          toId: target.id,
          fromPos: ex.position,
          toPos: target.position,
          label: `${ex.name} → ${target.name}`,
        });
      }
    }
  }

  for (const rel of HISTORICAL_RELATIONSHIPS) {
    const fromEx = exhibitBySlug.get(rel.fromSlug);
    const toEx = exhibitBySlug.get(rel.toSlug);
    if (fromEx && toEx) {
      connections.push({
        id: rel.id,
        fromId: fromEx.id,
        toId: toEx.id,
        fromPos: fromEx.position,
        toPos: toEx.position,
        label: `${fromEx.name} (${rel.relationshipType.replace(/_/g, " ")}) ${toEx.name}`,
      });
    }
  }

  const events: UniverseEventItem[] = rawEvents.map((ev) => ({
    ...ev,
    eraLabel: eraMap.get(ev.eraSlug)?.periodLabel ?? ev.eraSlug,
  }));

  return { eraNodes, exhibits, connections, events };
}
