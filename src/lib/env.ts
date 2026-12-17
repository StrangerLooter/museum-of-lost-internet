import { z } from "zod";

export const DataModeSchema = z.enum([
  "fixture",
  "local_db",
  "production_db",
  "test",
]);

export type MuseumDataMode = z.infer<typeof DataModeSchema>;

const ServerEnvSchema = z.object({
  MUSEUM_DATA_MODE: DataModeSchema.default("fixture"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  NEXT_PUBLIC_SANDBOX_ORIGIN: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_R2_PUBLIC_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_MEDIA_CDN_URL: z.string().url().optional().or(z.literal("")),
  AI_PROVIDER: z.enum(["gemini", "openai", "anthropic", "stub"]).default("stub"),
  SUBMISSIONS_REQUIRE_AUTH: z.enum(["true", "false"]).optional(),
  MUSEUM_EDITOR_TOKEN: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional().or(z.literal("")),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

export function getServerEnv(): ServerEnv {
  const parsed = ServerEnvSchema.safeParse({
    MUSEUM_DATA_MODE: process.env.MUSEUM_DATA_MODE ?? "fixture",
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
    NEXT_PUBLIC_SANDBOX_ORIGIN: process.env.NEXT_PUBLIC_SANDBOX_ORIGIN ?? "",
    NEXT_PUBLIC_R2_PUBLIC_URL: process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "",
    NEXT_PUBLIC_MEDIA_CDN_URL: process.env.NEXT_PUBLIC_MEDIA_CDN_URL ?? "",
    AI_PROVIDER: process.env.AI_PROVIDER ?? "stub",
    SUBMISSIONS_REQUIRE_AUTH: process.env.SUBMISSIONS_REQUIRE_AUTH,
    MUSEUM_EDITOR_TOKEN: process.env.MUSEUM_EDITOR_TOKEN,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL ?? "",
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
  });

  if (!parsed.success) {
    return {
      MUSEUM_DATA_MODE: "fixture",
      AI_PROVIDER: "stub",
    };
  }

  return parsed.data;
}

export function isSupabasePersistenceConfigured(): boolean {
  const env = getServerEnv();
  return Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
}

export function isDatabaseConfigured(): boolean {
  const env = getServerEnv();
  return isSupabasePersistenceConfigured() || Boolean(env.DATABASE_URL?.trim());
}

/**
 * Prevents silent fallback to static fixtures when MUSEUM_DATA_MODE is "production_db".
 */
export function assertDatabaseReadyForMode(): {
  ok: true;
  mode: MuseumDataMode;
} | {
  ok: false;
  mode: MuseumDataMode;
  reason: string;
} {
  const env = getServerEnv();
  if (
    (env.MUSEUM_DATA_MODE === "production_db" || env.MUSEUM_DATA_MODE === "local_db") &&
    !isDatabaseConfigured()
  ) {
    return {
      ok: false,
      mode: env.MUSEUM_DATA_MODE,
      reason: `Database credentials are required when MUSEUM_DATA_MODE=${env.MUSEUM_DATA_MODE}.`,
    };
  }
  return { ok: true, mode: env.MUSEUM_DATA_MODE };
}
