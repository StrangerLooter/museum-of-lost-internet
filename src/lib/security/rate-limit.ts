import crypto from "crypto";
import type { NextRequest } from "next/server";

export interface RateLimitConfig {
  keyPrefix: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  mode: "distributed" | "memory";
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const MEMORY_STORE = new Map<string, MemoryBucket>();
const MAX_MEMORY_KEYS = 2000;

function pruneMemoryStore(now: number) {
  if (MEMORY_STORE.size < MAX_MEMORY_KEYS) return;
  for (const [key, bucket] of MEMORY_STORE.entries()) {
    if (bucket.resetAt <= now) {
      MEMORY_STORE.delete(key);
    }
  }
  if (MEMORY_STORE.size >= MAX_MEMORY_KEYS) {
    const firstKey = MEMORY_STORE.keys().next().value;
    if (firstKey) MEMORY_STORE.delete(firstKey);
  }
}

export function getClientIdentifier(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const rawIp =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "anonymous";
  const salt = process.env.RATE_LIMIT_SALT ?? "museum-lost-internet-v1";
  return crypto
    .createHash("sha256")
    .update(`${salt}:${rawIp}`)
    .digest("hex")
    .slice(0, 24);
}

async function checkUpstashRateLimit(
  bucketKey: string,
  config: RateLimitConfig
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", bucketKey],
        ["PTTL", bucketKey],
      ]),
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    let pttl = Number(data[1]?.result ?? -1);

    if (pttl < 0) {
      await fetch(`${url.replace(/\/$/, "")}/pexpire/${encodeURIComponent(bucketKey)}/${config.windowMs}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(2000),
      });
      pttl = config.windowMs;
    }

    const resetAt = Date.now() + Math.max(pttl, 0);
    return {
      allowed: count <= config.limit,
      limit: config.limit,
      remaining: Math.max(0, config.limit - count),
      resetAt,
      mode: "distributed",
    };
  } catch {
    return null;
  }
}

export async function checkRateLimit(
  request: NextRequest,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const clientId = getClientIdentifier(request);
  const bucketKey = `${config.keyPrefix}:${clientId}`;

  const distributed = await checkUpstashRateLimit(bucketKey, config);
  if (distributed) return distributed;

  const now = Date.now();
  pruneMemoryStore(now);

  const existing = MEMORY_STORE.get(bucketKey);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + config.windowMs;
    MEMORY_STORE.set(bucketKey, { count: 1, resetAt });
    return {
      allowed: true,
      limit: config.limit,
      remaining: Math.max(0, config.limit - 1),
      resetAt,
      mode: "memory",
    };
  }

  existing.count += 1;
  MEMORY_STORE.set(bucketKey, existing);
  return {
    allowed: existing.count <= config.limit,
    limit: config.limit,
    remaining: Math.max(0, config.limit - existing.count),
    resetAt: existing.resetAt,
    mode: "memory",
  };
}

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const retryAfterSec = Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000));
  return {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.resetAt / 1000)),
    "X-RateLimit-Mode": result.mode,
    ...(result.allowed ? {} : { "Retry-After": String(retryAfterSec) }),
  };
}
