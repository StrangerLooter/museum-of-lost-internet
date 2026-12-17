import { describe, expect, it, vi } from "vitest";
import { WaybackCdxClient } from "../archive/cdx-client";

describe("WaybackCdxClient", () => {
  it("builds a valid CDX query URL with default statuscode:200 filter", () => {
    const client = new WaybackCdxClient({ minIntervalMs: 0 });
    const url = client.buildCdxUrl({
      url: "http://www.geocities.com",
      from: "1996",
      to: "2000",
      limit: 10,
      collapse: "timestamp:8",
    });

    const parsed = new URL(url);
    expect(parsed.origin).toBe("https://web.archive.org");
    expect(parsed.pathname).toBe("/cdx/search/cdx");
    expect(parsed.searchParams.get("output")).toBe("json");
    expect(parsed.searchParams.get("filter")).toBe("statuscode:200");
    expect(parsed.searchParams.get("limit")).toBe("10");
  });

  it("parses CDX JSON array responses into capture records", () => {
    const client = new WaybackCdxClient({ minIntervalMs: 0 });
    const records = client.parseCdxJson([
      ["timestamp", "original", "statuscode", "mimetype"],
      ["19961221000000", "http://www.geocities.com/", "200", "text/html"],
    ]);

    expect(records).toHaveLength(1);
    expect(records[0]).toEqual({
      timestamp: "19961221000000",
      originalUrl: "http://www.geocities.com/",
      statusCode: 200,
      mimeType: "text/html",
      waybackUrl: "https://web.archive.org/web/19961221000000/http://www.geocities.com/",
    });
  });

  it("retries on 429 rate-limit responses and succeeds", async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 429 })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => [
          ["timestamp", "original", "statuscode", "mimetype"],
          ["20051101000000", "http://www.myspace.com/", "200", "text/html"],
        ],
      });

    const client = new WaybackCdxClient({
      minIntervalMs: 0,
      fetchImpl: mockFetch as unknown as typeof fetch,
    });

    const records = await client.queryCaptures({
      url: "http://www.myspace.com/",
      limit: 5,
      collapse: "timestamp:8",
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(records).toHaveLength(1);
    expect(records[0].timestamp).toBe("20051101000000");
  });
});
