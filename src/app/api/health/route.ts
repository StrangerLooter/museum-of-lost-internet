import { NextResponse } from "next/server";
import {
  assertDatabaseReadyForMode,
  getServerEnv,
  isDatabaseConfigured,
} from "@/lib/env";
import { auditMediaHealth } from "@/lib/media/pipeline";
import { getR2ConfigStatus } from "@/lib/media/r2-storage";
import { auditKnowledgeQuality } from "@/lib/data/knowledge-graph";

export async function GET() {
  const env = getServerEnv();
  const dbReady = assertDatabaseReadyForMode();
  const r2 = getR2ConfigStatus();
  const media = auditMediaHealth();
  const knowledge = auditKnowledgeQuality();

  const status = dbReady.ok ? 200 : 503;

  return NextResponse.json(
    {
      status: dbReady.ok ? "ok" : "degraded",
      dataMode: env.MUSEUM_DATA_MODE,
      databaseConfigured: isDatabaseConfigured(),
      r2Configured: r2.configured,
      sandboxConfigured: Boolean(env.NEXT_PUBLIC_SANDBOX_ORIGIN),
      mediaHealthy: media.healthy,
      knowledgeHealthy: knowledge.healthy,
      timestamp: new Date().toISOString(),
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
