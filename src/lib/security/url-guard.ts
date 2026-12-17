const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /\.localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\./,
  /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^\[::1\]$/,
  /^\[::\]$/,
  /^\[::ffff:/i,
  /^\[fe[89ab][0-9a-f]:/i,
  /^\[f[cd][0-9a-f]{2}:/i,
  /\.local$/i,
  /\.internal$/i,
];

export function isPrivateOrLoopbackHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.+$/, "");
  if (!normalized) return true;
  return PRIVATE_HOST_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function validateExternalHttpUrl(
  rawUrl: string
): { valid: true; url: URL } | { valid: false; reason: string } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { valid: false, reason: "Invalid URL format" };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return {
      valid: false,
      reason: "Only http:// and https:// protocols are permitted",
    };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, reason: "Embedded URL credentials are not permitted" };
  }

  if (isPrivateOrLoopbackHost(parsed.hostname)) {
    return {
      valid: false,
      reason: "Private, loopback, or internal network addresses are not permitted",
    };
  }

  return { valid: true, url: parsed };
}

export function isValidReconstructionSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 120;
}

export function getValidSandboxOrigin(
  rawOrigin: string | undefined,
  currentOrigin?: string
): string | null {
  if (!rawOrigin) return null;
  const trimmed = rawOrigin.trim().replace(/\/$/, "");
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const isLocalDev =
    parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
  if (parsed.protocol !== "https:" && !isLocalDev) {
    return null;
  }

  if (currentOrigin && parsed.origin === currentOrigin) {
    return null;
  }

  return parsed.origin;
}
