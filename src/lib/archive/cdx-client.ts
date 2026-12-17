import { CdxQueryParams, CdxQueryParamsSchema } from "../domain/schemas";

export interface CdxCaptureRecord {
  timestamp: string;
  originalUrl: string;
  statusCode: number;
  mimeType: string;
  waybackUrl: string;
}

/**
 * Rate-limited client for the Internet Archive Wayback CDX Server API.
 * Enforces <= 1 request per second and exponential backoff on 429/504 responses
 * to prevent IP firewall blocks per official CDX guidelines.
 */
export class WaybackCdxClient {
  private lastRequestAt = 0;
  private readonly minIntervalMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(options?: { minIntervalMs?: number; fetchImpl?: typeof fetch }) {
    this.minIntervalMs = options?.minIntervalMs ?? 1100; // >1s safe margin (<60 req/min)
    this.fetchImpl = options?.fetchImpl ?? fetch;
  }

  private async throttle(): Promise<void> {
    const now = Date.now();
    const elapsed = now - this.lastRequestAt;
    if (elapsed < this.minIntervalMs && this.lastRequestAt > 0) {
      await new Promise((resolve) =>
        setTimeout(resolve, this.minIntervalMs - elapsed)
      );
    }
    this.lastRequestAt = Date.now();
  }

  public buildCdxUrl(rawParams: CdxQueryParams): string {
    const params = CdxQueryParamsSchema.parse(rawParams);
    const search = new URLSearchParams({
      url: params.url,
      output: "json",
      fl: "timestamp,original,statuscode,mimetype",
      filter: "statuscode:200",
      collapse: params.collapse,
      limit: String(params.limit),
    });

    if (params.from) search.set("from", params.from);
    if (params.to) search.set("to", params.to);

    return `https://web.archive.org/cdx/search/cdx?${search.toString()}`;
  }

  public parseCdxJson(rows: unknown): CdxCaptureRecord[] {
    if (!Array.isArray(rows) || rows.length <= 1) {
      return [];
    }

    const [header, ...dataRows] = rows;
    if (!Array.isArray(header)) return [];

    const tsIdx = header.indexOf("timestamp");
    const origIdx = header.indexOf("original");
    const statusIdx = header.indexOf("statuscode");
    const mimeIdx = header.indexOf("mimetype");

    if (tsIdx === -1 || origIdx === -1) return [];

    return dataRows
      .filter((row): row is string[] => Array.isArray(row))
      .map((row) => {
        const timestamp = String(row[tsIdx] ?? "");
        const originalUrl = String(row[origIdx] ?? "");
        const statusCode = Number(row[statusIdx] ?? 200);
        const mimeType = String(row[mimeIdx] ?? "text/html");
        return {
          timestamp,
          originalUrl,
          statusCode,
          mimeType,
          waybackUrl: `https://web.archive.org/web/${timestamp}/${originalUrl}`,
        };
      })
      .filter((r) => r.timestamp.length >= 8 && r.originalUrl.length > 0);
  }

  public async queryCaptures(
    rawParams: CdxQueryParams,
    maxRetries = 2
  ): Promise<CdxCaptureRecord[]> {
    const url = this.buildCdxUrl(rawParams);
    let attempt = 0;

    while (attempt <= maxRetries) {
      await this.throttle();
      const response = await this.fetchImpl(url, {
        headers: {
          "User-Agent": "MuseumOfLostInternet/0.1 (Archival Research)",
        },
      });

      if (response.ok) {
        const json = (await response.json()) as unknown;
        return this.parseCdxJson(json);
      }

      if ((response.status === 429 || response.status === 504) && attempt < maxRetries) {
        const backoffMs = Math.pow(2, attempt + 1) * 1000;
        await new Promise((resolve) => setTimeout(resolve, backoffMs));
        attempt++;
        continue;
      }

      throw new Error(`Wayback CDX API failed with status ${response.status}`);
    }

    return [];
  }
}
