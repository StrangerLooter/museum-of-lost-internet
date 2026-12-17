import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { runAdvancedSearch } from "@/lib/search/search-service";
import { checkRateLimit, rateLimitHeaders } from "@/lib/security/rate-limit";

const SearchApiSchema = z.object({
  q: z.string().max(120).optional().default(""),
  type: z
    .enum(["all", "website", "artifact", "community", "era", "event", "claim"])
    .optional()
    .default("all"),
  era: z.string().max(80).optional(),
  category: z.string().max(80).optional(),
  technology: z.string().max(80).optional(),
  status: z.string().max(60).optional(),
  hasSources: z.enum(["all", "with_sources"]).optional().default("all"),
  yearFrom: z.coerce.number().int().min(1960).max(2030).optional(),
  yearTo: z.coerce.number().int().min(1960).max(2030).optional(),
  sort: z
    .enum(["relevance", "alpha_asc", "alpha_desc", "date_asc", "date_desc"])
    .optional()
    .default("relevance"),
  page: z.coerce.number().int().min(1).max(100).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(24).optional().default(12),
});

export async function GET(request: NextRequest) {
  const rate = await checkRateLimit(request, {
    keyPrefix: "search",
    limit: 60,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Search rate limit exceeded." },
      { status: 429, headers: rateLimitHeaders(rate) }
    );
  }

  const sp = request.nextUrl.searchParams;
  const parsed = SearchApiSchema.safeParse({
    q: sp.get("q") ?? "",
    type: sp.get("type") ?? "all",
    era: sp.get("era") || undefined,
    category: sp.get("category") || undefined,
    technology: sp.get("technology") || undefined,
    status: sp.get("status") || undefined,
    hasSources: sp.get("hasSources") || "all",
    yearFrom: sp.get("yearFrom") || undefined,
    yearTo: sp.get("yearTo") || undefined,
    sort: sp.get("sort") ?? "relevance",
    page: sp.get("page") ?? "1",
    pageSize: sp.get("pageSize") ?? "12",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid search parameters", details: parsed.error.flatten() },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  try {
    const response = runAdvancedSearch(parsed.data);
    return NextResponse.json(response, {
      headers: {
        ...rateLimitHeaders(rate),
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Search backend unavailable.",
      },
      { status: 503, headers: rateLimitHeaders(rate) }
    );
  }
}
