import { describe, expect, it } from "vitest";
import {
  filterWebsites,
  getAllEras,
  getAllWebsites,
  searchMuseum,
} from "../domain/repository";
import { SubmissionInputSchema } from "../domain/schemas";

describe("Museum Repository & Provenance Integrity", () => {
  it("loads all 8 historical eras in chronological sort order", () => {
    const eras = getAllEras();
    expect(eras).toHaveLength(8);
    expect(eras[0].slug).toBe("pre-1990-networks");
    expect(eras[7].slug).toBe("2021-present-ai-web");
  });

  it("ensures every verified website has at least one capture and source citation", () => {
    const sites = getAllWebsites();
    expect(sites.length).toBeGreaterThanOrEqual(8);
    for (const site of sites) {
      expect(site.captures.length).toBeGreaterThan(0);
      expect(site.sources.length).toBeGreaterThan(0);
      expect(site.editorialStatus).toBe("VERIFIED");
    }
  });

  it("filters websites by era and keyword", () => {
    const results = filterWebsites({
      era: "1996-2000-commercial-boom",
      q: "geocities",
    });
    expect(results).toHaveLength(1);
    expect(results[0].slug).toBe("geocities");
  });

  it("performs unified search across entities", () => {
    const res = searchMuseum({ q: "geocities", type: "all" });
    expect(res.websites.length).toBeGreaterThanOrEqual(1);
    expect(res.artifacts.length).toBeGreaterThanOrEqual(1);
    expect(res.events.length).toBeGreaterThanOrEqual(1);
    expect(res.totalCount).toBeGreaterThanOrEqual(3);
  });

  it("validates community submission payloads with Zod", () => {
    const valid = SubmissionInputSchema.safeParse({
      title: "Tripod",
      url: "http://www.tripod.lycos.com",
      type: "NEW_ENTRY",
      eraSlug: "1996-2000-commercial-boom",
      sourceUrl: "https://web.archive.org/web/*/http://www.tripod.lycos.com/",
      notes: "1990s personal homepage hosting pioneer acquired by Lycos.",
      contributorName: "@historian",
    });
    expect(valid.success).toBe(true);

    const invalid = SubmissionInputSchema.safeParse({
      title: "A",
      url: "not-a-url",
      type: "NEW_ENTRY",
      eraSlug: "1996-2000-commercial-boom",
      sourceUrl: "bad",
      notes: "short",
      contributorName: "",
    });
    expect(invalid.success).toBe(false);
  });
});
