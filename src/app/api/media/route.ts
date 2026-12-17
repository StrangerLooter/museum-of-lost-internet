import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAllPublicMedia } from "@/lib/data/media";
import { auditMediaHealth } from "@/lib/media/pipeline";
import { getR2ConfigStatus } from "@/lib/media/r2-storage";

const editorialPatchSchema = z.object({
  assetId: z.string().min(2).max(120),
  caption: z.string().trim().min(5).max(500).optional(),
  alt: z.string().trim().min(5).max(300).optional(),
  verificationStatus: z
    .enum(["VERIFIED", "PENDING_RIGHTS_REVIEW", "REJECTED"])
    .optional(),
});

export async function GET() {
  const publicAssets = getAllPublicMedia();
  const health = auditMediaHealth();
  const r2 = getR2ConfigStatus();

  return NextResponse.json(
    {
      assets: publicAssets,
      health: {
        totalManifestRecords: health.totalManifestRecords,
        verifiedPublicCount: health.verifiedPublicCount,
        pendingReviewCount: health.pendingReviewCount,
        healthy: health.healthy,
      },
      storage: {
        r2Configured: r2.configured,
      },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      },
    }
  );
}

/**
 * Editorial media administration endpoint — strictly fail-closed.
 * Requires configured MUSEUM_EDITOR_TOKEN and matching Authorization header.
 */
export async function PATCH(request: NextRequest) {
  const expectedToken = process.env.MUSEUM_EDITOR_TOKEN?.trim();
  if (!expectedToken) {
    return NextResponse.json(
      {
        error: "Editorial media administration is disabled until MUSEUM_EDITOR_TOKEN and Supabase persistence are configured.",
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

  const parsed = editorialPatchSchema.safeParse(body);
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
