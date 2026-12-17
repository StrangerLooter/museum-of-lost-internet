import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  HISTORICAL_CLAIMS,
  HISTORICAL_RELATIONSHIPS,
  auditKnowledgeQuality,
} from "@/lib/data/knowledge-graph";

const claimReviewSchema = z.object({
  claimId: z.string().min(2).max(120),
  confidence: z.enum([
    "VERIFIED_FACT",
    "STRONGLY_SUPPORTED",
    "REPORTED_ACCOUNT",
    "PERSONAL_MEMORY",
    "SPECULATIVE_RECONSTRUCTION",
    "UNKNOWN",
    "DISPUTED",
  ]),
  reasonForChange: z.string().trim().min(5).max(500),
  sourceUrl: z.string().url(),
});

export async function GET() {
  return NextResponse.json(
    {
      claims: HISTORICAL_CLAIMS,
      relationships: HISTORICAL_RELATIONSHIPS,
      quality: auditKnowledgeQuality(),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      },
    }
  );
}

/**
 * Editorial claim verification endpoint — strictly fail-closed.
 */
export async function PATCH(request: NextRequest) {
  const expectedToken = process.env.MUSEUM_EDITOR_TOKEN?.trim();
  if (!expectedToken) {
    return NextResponse.json(
      {
        error:
          "Editorial claim verification is disabled until MUSEUM_EDITOR_TOKEN and Supabase persistence are configured.",
      },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization") ?? "";
  if (authHeader !== `Bearer ${expectedToken}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = claimReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      error: "Supabase editorial persistence not connected in static-seed mode.",
      validatedPayload: parsed.data,
    },
    { status: 503 }
  );
}
