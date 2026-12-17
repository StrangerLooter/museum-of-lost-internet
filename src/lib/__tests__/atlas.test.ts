import { describe, expect, it } from "vitest";
import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllEvents,
  getAllWebsites,
  getAtlasNodes,
  getMemoryTrails,
} from "../domain/repository";

describe("Atlas & Memory Trails Historical Integrity", () => {
  it("validates all AtlasNode geographic coordinates and era references", () => {
    const nodes = getAtlasNodes();
    const eraSlugs = new Set(getAllEras().map((e) => e.slug));

    expect(nodes.length).toBeGreaterThanOrEqual(10);
    for (const node of nodes) {
      expect(node.origin.lat).toBeGreaterThanOrEqual(-90);
      expect(node.origin.lat).toBeLessThanOrEqual(90);
      expect(node.origin.lng).toBeGreaterThanOrEqual(-180);
      expect(node.origin.lng).toBeLessThanOrEqual(180);
      expect(eraSlugs.has(node.eraSlug)).toBe(true);
      expect(node.sourceUrl.startsWith("https://")).toBe(true);
    }
  });

  it("validates all MemoryTrail stops resolve to real museum entities", () => {
    const trails = getMemoryTrails();
    const websiteSlugs = new Set(getAllWebsites().map((w) => w.slug));
    const artifactSlugs = new Set(getAllArtifacts().map((a) => a.slug));
    const communitySlugs = new Set(getAllCommunities().map((c) => c.slug));
    const eventAndEraSlugs = new Set([
      ...getAllEvents().map((ev) => ev.slug),
      ...getAllEras().map((e) => e.slug),
    ]);

    expect(trails.length).toBeGreaterThanOrEqual(3);
    for (const trail of trails) {
      expect(trail.stops.length).toBeGreaterThanOrEqual(3);
      trail.stops.forEach((stop, idx) => {
        expect(stop.order).toBe(idx + 1);
        if (stop.entityType === "website") {
          expect(websiteSlugs.has(stop.slug)).toBe(true);
        } else if (stop.entityType === "artifact") {
          expect(artifactSlugs.has(stop.slug)).toBe(true);
        } else if (stop.entityType === "community") {
          expect(communitySlugs.has(stop.slug)).toBe(true);
        } else if (stop.entityType === "event") {
          expect(eventAndEraSlugs.has(stop.slug)).toBe(true);
        }
      });
    }
  });
});
