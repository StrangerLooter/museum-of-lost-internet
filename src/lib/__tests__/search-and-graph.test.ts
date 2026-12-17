import { describe, expect, it } from "vitest";
import { runAdvancedSearch } from "../search/search-service";
import { queryKnowledgeGraph } from "../knowledge-graph/graph-service";

describe("M16 Advanced Search & Bounded Knowledge Graph", () => {
  it("ranks exact website matches first and supports multi-word, filter, sort, and pagination", () => {
    const exact = runAdvancedSearch({ q: "GeoCities" });
    expect(exact.totalCount).toBeGreaterThanOrEqual(1);
    expect(exact.results[0].document.slug).toBe("geocities");

    const multi = runAdvancedSearch({ q: "social network", type: "website" });
    expect(multi.totalCount).toBeGreaterThanOrEqual(1);

    const paged = runAdvancedSearch({ page: 1, pageSize: 5, sort: "date_asc" });
    expect(paged.results.length).toBe(5);
    expect(paged.totalPages).toBeGreaterThan(1);
    expect(paged.results[0].document.year).toBeLessThanOrEqual(
      paged.results[4].document.year
    );

    const empty = runAdvancedSearch({ q: "nonexistent-xyzzy-12345" });
    expect(empty.totalCount).toBe(0);
    expect(empty.results).toEqual([]);
  });

  it("enforces bounded depth and maxNodes in Knowledge Graph traversal", () => {
    const graph = queryKnowledgeGraph({
      focusSlug: "geocities",
      depth: 5,
      maxNodes: 100,
    });
    expect(graph.boundedDepth).toBe(2);
    expect(graph.maxNodes).toBe(32);
    expect(graph.nodes.length).toBeLessThanOrEqual(32);
    expect(graph.nodes.some((n) => n.slug === "geocities")).toBe(true);
    expect(graph.edges.length).toBeGreaterThanOrEqual(2);
    for (const edge of graph.edges) {
      expect(edge.sourceUrl.startsWith("https://")).toBe(true);
    }
  });
});
