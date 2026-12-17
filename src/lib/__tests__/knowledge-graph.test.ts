import { describe, expect, it } from "vitest";
import {
  HISTORICAL_CLAIMS,
  HISTORICAL_RELATIONSHIPS,
  auditKnowledgeQuality,
  getClaimsForExhibit,
  getRelationshipsForExhibit,
} from "../data/knowledge-graph";

describe("M14 Historical Knowledge Graph & Claim Verification", () => {
  it("passes knowledge quality checks with zero chronology or source errors", () => {
    const report = auditKnowledgeQuality();
    expect(report.healthy).toBe(true);
    expect(report.websiteCount).toBe(14);
    expect(report.eraCount).toBe(8);
    expect(report.artifactCount).toBe(4);
    expect(report.communityCount).toBe(2);
    expect(report.eventCount).toBe(6);
    expect(report.invalidChronologies).toEqual([]);
    expect(report.unsourcedClaims).toEqual([]);
    expect(report.brokenRelationshipTargets).toEqual([]);
  });

  it("ensures every website has at least one sourced claim and valid relationship lookups", () => {
    expect(HISTORICAL_CLAIMS.length).toBeGreaterThanOrEqual(14);
    expect(HISTORICAL_RELATIONSHIPS.length).toBeGreaterThanOrEqual(6);
    expect(getClaimsForExhibit("geocities").length).toBeGreaterThanOrEqual(2);
    expect(getRelationshipsForExhibit("geocities").length).toBeGreaterThanOrEqual(2);
  });
});
