import { NextRequest, NextResponse } from "next/server";
import { WaybackCdxClient } from "@/lib/archive/cdx-client";
import { CdxQueryParamsSchema } from "@/lib/domain/schemas";

const cdxClient = new WaybackCdxClient();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const parsed = CdxQueryParamsSchema.safeParse({
    url: searchParams.get("url") ?? "",
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
    limit: searchParams.get("limit") ? Number(searchParams.get("limit")) : 10,
    collapse: searchParams.get("collapse") ?? "timestamp:8",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid CDX query parameters", details: parsed.error.issues },
      { status: 400 }
    );
  }

  try {
    const captures = await cdxClient.queryCaptures(parsed.data);
    return NextResponse.json(
      { captures, count: captures.length },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "CDX query failed" },
      { status: 502 }
    );
  }
}
