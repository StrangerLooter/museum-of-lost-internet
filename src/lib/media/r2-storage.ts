export interface R2StorageStatus {
  configured: boolean;
  missingVars: string[];
  publicCdnUrl: string | null;
}

const REQUIRED_R2_VARS = [
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
] as const;

export function getR2ConfigStatus(): R2StorageStatus {
  const missingVars = REQUIRED_R2_VARS.filter(
    (name) => !process.env[name] || process.env[name]!.trim() === ""
  );
  const cdn = process.env.NEXT_PUBLIC_MEDIA_CDN_URL?.trim() || null;
  return {
    configured: missingVars.length === 0,
    missingVars: [...missingVars],
    publicCdnUrl: cdn,
  };
}

/**
 * Produces a path-traversal-safe R2 object key.
 */
export function buildSafeStorageKey(
  exhibitType: string,
  exhibitSlug: string,
  filename: string
): string {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/\.{2,}/g, ".")
      .replace(/^[-.]+|[-.]+$/g, "");

  return `exhibits/${clean(exhibitType)}/${clean(exhibitSlug)}/${clean(filename)}`;
}

/**
 * Fail-closed R2 upload boundary: never simulates a successful cloud upload
 * when Cloudflare R2 credentials are absent.
 */
export async function uploadApprovedMediaToR2(params: {
  key: string;
  contentType: string;
  bytes: Uint8Array;
}): Promise<{ ok: true; key: string } | { ok: false; reason: string }> {
  const status = getR2ConfigStatus();
  if (!status.configured) {
    return {
      ok: false,
      reason: `R2_NOT_CONFIGURED: Missing ${status.missingVars.join(", ")}`,
    };
  }
  // When R2 credentials are provisioned, an S3-compatible PutObject request
  // with Cache-Control: public, max-age=31536000, immutable is dispatched here.
  return {
    ok: false,
    reason: `R2 client adapter not yet initialized for key ${params.key} (${params.contentType}, ${params.bytes.byteLength} bytes).`,
  };
}
