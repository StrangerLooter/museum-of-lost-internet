import { CdxQueryParams, CdxQueryParamsSchema } from "../domain/schemas";

export interface CdxCaptureRecord {
  timestamp: string;
  originalUrl: string;
  statusCode: number;
  mimeType: string;
  waybackUrl: string;
}

interface CacheEntry {
  records: CdxCaptureRecord[];
  expiresAt: number;
}

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const MAX_CACHE_ENTRIES = 200;

/**
 * Rate-limited client for the Internet Archive Wayback CDX Server API.
 * Enforces <= 1 request per second, request timeouts, bounded response caching,
 * in-flight deduplication, and exponential backoff on 429/504 responses.
 */
export class WaybackCdxClient {
  private lastRequestAt = 0;
  private readonly minIntervalMs: number;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;
  private readonly cache = new Map<string, CacheEntry>();
  private readonly inflight = new Map<string, Promise<CdxCaptureRecord[]>>();

  constructor(options?: {
    minIntervalMs?: number;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
  }) {
    this.minIntervalMs = options?.minIntervalMs ?? 1100; // >1s safe margin (<60 req/min)
    this.timeoutMs = options?.timeoutMs ?? 8000;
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
      .filter((r) => /^\d{8,14}$/.test(r.timestamp) && r.originalUrl.length > 0);
  }

  private getCached(key: string): CdxCaptureRecord[] | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      this.cache.delete(key);
      return null;
    }
    return entry.records;
  }

  private setCached(key: string, records: CdxCaptureRecord[]) {
    if (this.cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }
    this.cache.set(key, {
      records,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
  }

  public async queryCaptures(
    rawParams: CdxQueryParams,
    maxRetries = 2
  ): Promise<CdxCaptureRecord[]> {
    const url = this.buildCdxUrl(rawParams);

    const cached = this.getCached(url);
    if (cached) return cached;

    const existingInflight = this.inflight.get(url);
    if (existingInflight) return existingInflight;

    const promise = this.executeQuery(url, maxRetries).finally(() => {
      this.inflight.delete(url);
    });
    this.inflight.set(url, promise);
    return promise;
  }

  private async executeQuery(
    url: string,
    maxRetries: number
  ): Promise<CdxCaptureRecord[]> {
    let attempt = 0;

    while (attempt <= maxRetries) {
      await this.throttle();
      const response = await this.fetchImpl(url, {
        headers: {
          "User-Agent": "MuseumOfLostInternet/0.1 (Archival Research)",
        },
        signal: AbortSignal.timeout(this.timeoutMs),
      });

      if (response.ok) {
        const json = (await response.json()) as unknown;
        const records = this.parseCdxJson(json);
        this.setCached(url, records);
        return records;
      }

      if ((response.status === 429 || response.status === 504) && attempt < maxRetries) {
        const jitter = Math.floor(Math.random() * 350);
        const backoffMs = Math.pow(2, attempt + 1) * 1000 + jitter;
        await new Promise((resolve) => setTimeout(resolve, backoffMs));
        attempt++;
        continue;
      }

      throw new Error(`Wayback CDX API failed with status ${response.status}`);
    }

    return [];
  }
}
