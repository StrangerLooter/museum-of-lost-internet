import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import manifestData from "../../../museum-media-workbench/media-manifest.json";
import type { VerifiedMediaAsset } from "@/lib/data/media";

export const ALLOWED_MEDIA_MIMES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "video/mp4",
  "video/webm",
] as const;

export type AllowedMediaMime = (typeof ALLOWED_MEDIA_MIMES)[number];

export const MAX_MEDIA_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB

/**
 * Inspects file magic bytes instead of trusting file extensions or client MIME headers.
 * Explicitly rejects SVG/HTML/XML and executable binaries.
 */
export function detectMagicMime(bytes: Uint8Array): AllowedMediaMime | null {
  if (bytes.length < 12) return null;

  // Reject HTML / XML / SVG text payloads
  const headAscii = Buffer.from(bytes.slice(0, 64))
    .toString("utf8")
    .trimStart()
    .toLowerCase();
  if (
    headAscii.startsWith("<svg") ||
    headAscii.startsWith("<?xml") ||
    headAscii.startsWith("<!doctype") ||
    headAscii.startsWith("<html") ||
    headAscii.startsWith("<script")
  ) {
    return null;
  }

  // Reject Windows PE (MZ) or ELF executables
  if (
    (bytes[0] === 0x4d && bytes[1] === 0x5a) ||
    (bytes[0] === 0x7f && bytes[1] === 0x45 && bytes[2] === 0x4c && bytes[3] === 0x46)
  ) {
    return null;
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }

  // GIF: GIF87a or GIF89a
  const sig6 = Buffer.from(bytes.slice(0, 6)).toString("ascii");
  if (sig6 === "GIF87a" || sig6 === "GIF89a") {
    return "image/gif";
  }

  // WebP: RIFF....WEBP
  const riff = Buffer.from(bytes.slice(0, 4)).toString("ascii");
  const webp = Buffer.from(bytes.slice(8, 12)).toString("ascii");
  if (riff === "RIFF" && webp === "WEBP") {
    return "image/webp";
  }

  // MP4 / ISO BMFF: ....ftyp
  const ftyp = Buffer.from(bytes.slice(4, 8)).toString("ascii");
  if (ftyp === "ftyp") {
    return "video/mp4";
  }

  // WebM / EBML: 1A 45 DF A3
  if (
    bytes[0] === 0x1a &&
    bytes[1] === 0x45 &&
    bytes[2] === 0xdf &&
    bytes[3] === 0xa3
  ) {
    return "video/webm";
  }

  return null;
}

export function validateMediaUpload(
  bytes: Uint8Array,
  maxBytes: number = MAX_MEDIA_UPLOAD_BYTES
):
  | { valid: true; mimeType: AllowedMediaMime; sha256: string; sizeBytes: number }
  | { valid: false; reason: string } {
  if (bytes.byteLength === 0) {
    return { valid: false, reason: "Empty file payload." };
  }
  if (bytes.byteLength > maxBytes) {
    return { valid: false, reason: `File exceeds ${maxBytes} byte limit.` };
  }
  const mimeType = detectMagicMime(bytes);
  if (!mimeType) {
    return {
      valid: false,
      reason: "Unsupported or unsafe file signature (SVG/HTML/executables rejected).",
    };
  }
  const sha256 = crypto.createHash("sha256").update(bytes).digest("hex");
  return { valid: true, mimeType, sha256, sizeBytes: bytes.byteLength };
}

export interface MediaHealthReport {
  totalManifestRecords: number;
  verifiedPublicCount: number;
  pendingReviewCount: number;
  missingDiskFiles: string[];
  duplicateChecksums: string[];
  missingAltOrCaption: string[];
  unapprovedPublicLeaks: string[];
  healthy: boolean;
}

export function auditMediaHealth(
  projectRoot: string = process.cwd()
): MediaHealthReport {
  const assets = manifestData as VerifiedMediaAsset[];
  const seenHashes = new Map<string, string>();
  const duplicateChecksums: string[] = [];
  const missingDiskFiles: string[] = [];
  const missingAltOrCaption: string[] = [];
  const unapprovedPublicLeaks: string[] = [];

  let verifiedPublicCount = 0;
  let pendingReviewCount = 0;

  for (const asset of assets) {
    if (asset.sha256) {
      const prev = seenHashes.get(asset.sha256);
      if (prev) {
        duplicateChecksums.push(`${asset.id} duplicates ${prev} (${asset.sha256})`);
      } else {
        seenHashes.set(asset.sha256, asset.id);
      }
    }

    if (asset.publicDisplay && asset.verificationStatus !== "VERIFIED") {
      unapprovedPublicLeaks.push(asset.id);
    }

    if (asset.publicDisplay && asset.verificationStatus === "VERIFIED") {
      verifiedPublicCount += 1;
      if (!asset.alt || asset.alt.trim().length < 5 || !asset.caption) {
        missingAltOrCaption.push(asset.id);
      }
      if (asset.publicUrl) {
        const diskPath = path.join(
          projectRoot,
          "public",
          asset.publicUrl.replace(/^\//, "")
        );
        if (!fs.existsSync(diskPath)) {
          missingDiskFiles.push(asset.id);
        }
      } else {
        missingDiskFiles.push(asset.id);
      }
    } else {
      pendingReviewCount += 1;
    }
  }

  return {
    totalManifestRecords: assets.length,
    verifiedPublicCount,
    pendingReviewCount,
    missingDiskFiles,
    duplicateChecksums,
    missingAltOrCaption,
    unapprovedPublicLeaks,
    healthy:
      missingDiskFiles.length === 0 &&
      duplicateChecksums.length === 0 &&
      missingAltOrCaption.length === 0 &&
      unapprovedPublicLeaks.length === 0,
  };
}
