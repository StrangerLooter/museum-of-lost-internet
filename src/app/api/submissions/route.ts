import { NextRequest, NextResponse } from "next/server";
import { SubmissionInputSchema } from "@/lib/domain/schemas";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = SubmissionInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed" },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/submissions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        target_entity_type: "website",
        submission_type: parsed.data.type,
        status: "PENDING_REVIEW",
        payload: parsed.data,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to persist submission to database" },
        { status: 502 }
      );
    }

    const rows = (await res.json()) as { id?: string }[];
    return NextResponse.json(
      {
        id: rows[0]?.id ?? `SUB-${Date.now()}`,
        status: "PENDING_REVIEW",
        persisted: true,
        data: parsed.data,
      },
      { status: 201 }
    );
  }

  return NextResponse.json(
    {
      id: `SUB-${Date.now().toString().slice(-4)}`,
      status: "PENDING_REVIEW",
      persisted: false,
      data: parsed.data,
    },
    { status: 201 }
  );
}
