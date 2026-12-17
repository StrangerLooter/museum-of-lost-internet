import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { queryKnowledgeGraph } from "@/lib/knowledge-graph/graph-service";
import { checkRateLimit, rateLimitHeaders } from "@/lib/security/rate-limit";

const GraphQuerySchema = z.object({
  focus: z.string().max(80).optional(),
  relationshipType: z.string().max(60).optional(),
  depth: z.coerce.number().int().min(1).max(2).optional().default(1),
  maxNodes: z.coerce.number().int().min(4).max(32).optional().default(24),
});

export async function GET(request: NextRequest) {
  const rate = await checkRateLimit(request, {
    keyPrefix: "graph",
    limit: 60,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Graph rate limit exceeded." },
      { status: 429, headers: rateLimitHeaders(rate) }
    );
  }

  const sp = request.nextUrl.searchParams;
  const parsed = GraphQuerySchema.safeParse({
    focus: sp.get("focus") || undefined,
    relationshipType: sp.get("relationshipType") || undefined,
    depth: sp.get("depth") ?? "1",
    maxNodes: sp.get("maxNodes") ?? "24",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid graph query parameters", details: parsed.error.flatten() },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  try {
    const graph = queryKnowledgeGraph({
      focusSlug: parsed.data.focus,
      relationshipType: parsed.data.relationshipType,
      depth: parsed.data.depth,
      maxNodes: parsed.data.maxNodes,
    });
    return NextResponse.json(graph, {
      headers: {
        ...rateLimitHeaders(rate),
        "Cache-Control": "public, max-age=120, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Graph service unavailable.",
      },
      { status: 503, headers: rateLimitHeaders(rate) }
    );
  }
}
