import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { SubmissionInputSchema } from "@/lib/domain/schemas";
import { getServerEnv, isSupabasePersistenceConfigured } from "@/lib/env";
import {
  checkRateLimit,
  getClientIdentifier,
  rateLimitHeaders,
} from "@/lib/security/rate-limit";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB

function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients / curl without Origin
  const rawHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const host = rawHost?.split(",")[0]?.trim();
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

async function resolveAuthenticatedUserId(
  request: NextRequest,
  supabaseUrl: string,
  anonKey: string
): Promise<string | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;

  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const user = (await res.json()) as { id?: string };
    return user.id ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Cross-origin submission rejected" },
      { status: 403 }
    );
  }

  const rate = await checkRateLimit(request, {
    keyPrefix: "submissions",
    limit: 5,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute before submitting again." },
      { status: 429, headers: rateLimitHeaders(rate) }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type must be application/json" },
      { status: 415, headers: rateLimitHeaders(rate) }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload exceeds 16 KB limit" },
      { status: 413, headers: rateLimitHeaders(rate) }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body" },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload exceeds 16 KB limit" },
      { status: 413, headers: rateLimitHeaders(rate) }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  const parsed = SubmissionInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed" },
      { status: 400, headers: rateLimitHeaders(rate) }
    );
  }

  const env = getServerEnv();
  const requireAuth = env.SUBMISSIONS_REQUIRE_AUTH === "true";
  let authenticatedUserId: string | null = null;

  if (env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    authenticatedUserId = await resolveAuthenticatedUserId(
      request,
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
  }

  if (requireAuth && !authenticatedUserId) {
    return NextResponse.json(
      { error: "Authentication required to submit historical records." },
      { status: 401, headers: rateLimitHeaders(rate) }
    );
  }

  const serverContributorId =
    authenticatedUserId ?? `anon:${getClientIdentifier(request)}`;
  const sanitizedPayload = {
    title: parsed.data.title,
    url: parsed.data.url,
    type: parsed.data.type,
    eraSlug: parsed.data.eraSlug,
    sourceUrl: parsed.data.sourceUrl,
    notes: parsed.data.notes,
    contributorDisplayName: parsed.data.contributorName,
    serverContributorRef: serverContributorId,
    submittedAt: new Date().toISOString(),
  };

  if (isSupabasePersistenceConfigured()) {
    try {
      const res = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: env.SUPABASE_SERVICE_ROLE_KEY!,
          Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY!}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          target_entity_type: "website",
          submission_type: parsed.data.type,
          status: "PENDING_REVIEW",
          payload: sanitizedPayload,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            error: "Failed to persist submission to archive database",
            persisted: false,
            mode: "production",
          },
          { status: 502, headers: rateLimitHeaders(rate) }
        );
      }

      const rows = (await res.json()) as { id?: string }[];
      return NextResponse.json(
        {
          id: rows[0]?.id ?? `SUB-${crypto.randomUUID().slice(0, 8)}`,
          status: "PENDING_REVIEW",
          persisted: true,
          mode: "production",
          data: sanitizedPayload,
        },
        { status: 201, headers: rateLimitHeaders(rate) }
      );
    } catch {
      return NextResponse.json(
        {
          error: "Database persistence temporarily unavailable",
          persisted: false,
          mode: "production",
        },
        { status: 502, headers: rateLimitHeaders(rate) }
      );
    }
  }

  if (env.MUSEUM_DATA_MODE === "production_db" && !isSupabasePersistenceConfigured()) {
    return NextResponse.json(
      {
        error: "Database persistence is required when MUSEUM_DATA_MODE=production_db.",
        persisted: false,
        mode: "production",
      },
      { status: 503, headers: rateLimitHeaders(rate) }
    );
  }

  return NextResponse.json(
    {
      id: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      status: "PENDING_REVIEW",
      persisted: false,
      mode: "demonstration",
      notice:
        "Demonstration mode: database persistence is not configured. Record was validated but not stored permanently.",
      data: sanitizedPayload,
    },
    { status: 201, headers: rateLimitHeaders(rate) }
  );
}
