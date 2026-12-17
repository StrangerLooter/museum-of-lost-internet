import { NextRequest, NextResponse } from "next/server";
import { WaybackCdxClient } from "@/lib/archive/cdx-client";
import { CdxQueryParamsSchema } from "@/lib/domain/schemas";
import { checkRateLimit, rateLimitHeaders } from "@/lib/security/rate-limit";

const cdxClient = new WaybackCdxClient();

export async function GET(request: NextRequest) {
  const rate = await checkRateLimit(request, {
    keyPrefix: "cdx",
    limit: 20,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded for archive snapshots. Please retry shortly." },
      { status: 429, headers: rateLimitHeaders(rate) }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawLimit = searchParams.get("limit");
  const parsed = CdxQueryParamsSchema.safeParse({
    url: searchParams.get("url") ?? "",
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
    limit: rawLimit ? Number(rawLimit) : 10,
    collapse: searchParams.get("collapse") ?? "timestamp:8",
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid CDX query parameters",
      },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  try {
    const captures = await cdxClient.queryCaptures(parsed.data);
    return NextResponse.json(
      { captures, count: captures.length },
      {
        headers: {
          ...rateLimitHeaders(rate),
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Archive snapshot service is temporarily unavailable." },
      { status: 502, headers: rateLimitHeaders(rate) }
    );
  }
}
