import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, rateLimitHeaders } from "@/lib/security/rate-limit";

const TelemetryEventSchema = z.object({
  kind: z.enum(["web-vital", "js-error", "api-failure", "webgl-failure"]),
  name: z.string().trim().min(1).max(64),
  value: z.number().finite().min(0).max(600_000).optional(),
  rating: z.enum(["good", "needs-improvement", "poor"]).optional(),
  path: z.string().trim().max(120).optional(),
});

export async function POST(request: NextRequest) {
  const rate = await checkRateLimit(request, {
    keyPrefix: "vitals",
    limit: 60,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false },
      { status: 429, headers: rateLimitHeaders(rate) }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > 4096) {
      return NextResponse.json({ ok: false }, { status: 413 });
    }
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = TelemetryEventSchema.safeParse(parsedBody);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Privacy-preserving structured log (no IP, no cookies, no user-agent PII)
  if (process.env.NODE_ENV === "production") {
    console.info("[MuseumTelemetry]", JSON.stringify(parsed.data));
  }

  return new NextResponse(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
      ...rateLimitHeaders(rate),
    },
  });
}
