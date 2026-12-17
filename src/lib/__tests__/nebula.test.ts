import { describe, expect, it } from "vitest";
import { buildUniverseDataset } from "../nebula/exhibit-adapter";
import { getRenderConfigForTier } from "../nebula/device-capabilities";

describe("Internet Memory Universe Engine", () => {
  it("normalizes all 8 eras and real museum exhibits deterministically", () => {
    const ds1 = buildUniverseDataset();
    const ds2 = buildUniverseDataset();

    expect(ds1.eraNodes).toHaveLength(8);
    expect(ds1.exhibits.length).toBeGreaterThanOrEqual(18);
    expect(ds1.connections.length).toBeGreaterThanOrEqual(1);

    // Deterministic positioning check
    expect(ds1.exhibits[0].position).toEqual(ds2.exhibits[0].position);
    expect(ds1.exhibits[5].position).toEqual(ds2.exhibits[5].position);
  });

  it("ensures every exhibit has a valid destination route and source citations", () => {
    const ds = buildUniverseDataset();
    for (const ex of ds.exhibits) {
      expect(ex.href.startsWith("/")).toBe(true);
      expect(ex.sources.length).toBeGreaterThan(0);
    }
  });

  it("maps device tiers to appropriate rendering budgets", () => {
    expect(getRenderConfigForTier("HIGH").ambientNodeCount).toBe(120);
    expect(getRenderConfigForTier("LOW").showConnections).toBe(false);
    expect(getRenderConfigForTier("NO_WEBGL").ambientNodeCount).toBe(0);
  });
});
