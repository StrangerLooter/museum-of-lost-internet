import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import manifest from "../../../museum-media-workbench/media-manifest.json";
import { getAllPublicMedia, getMediaWorkbenchSummary } from "../data/media";
import { auditMediaHealth, detectMagicMime, validateMediaUpload } from "../media/pipeline";
import { buildSafeStorageKey, getR2ConfigStatus } from "../media/r2-storage";

describe("M13 Historical Media Manifest & Provenance", () => {
  it("verifies every public media file exists on disk and matches its SHA-256 checksum", () => {
    const publicMedia = getAllPublicMedia();
    expect(publicMedia.length).toBeGreaterThanOrEqual(15);

    const root = path.resolve(process.cwd());
    for (const asset of publicMedia) {
      expect(asset.publicDisplay).toBe(true);
      expect(asset.verificationStatus).toBe("VERIFIED");
      expect(asset.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(asset.sourceUrl.startsWith("https://")).toBe(true);
      expect(asset.alt.length).toBeGreaterThan(10);

      const diskPath = path.join(root, "public", asset.publicUrl!.replace(/^\//, ""));
      expect(fs.existsSync(diskPath)).toBe(true);

      const actualHash = crypto
        .createHash("sha256")
        .update(fs.readFileSync(diskPath))
        .digest("hex");
      expect(actualHash).toBe(asset.sha256);
    }
  });

  it("excludes quarantined or pending-rights-review assets from public media helpers", () => {
    const summary = getMediaWorkbenchSummary();
    const publicIds = new Set(getAllPublicMedia().map((m) => m.id));
    expect(summary.total).toBe(manifest.length);
    expect(summary.pendingReviewCount).toBeGreaterThanOrEqual(1);
    expect(publicIds.has("media-limewire-quarantined")).toBe(false);
  });

  it("rejects SVG, HTML, and executable MZ payloads in magic-byte validation", () => {
    const svg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    const html = new TextEncoder().encode("<!DOCTYPE html><html><script>alert(1)</script></html>");
    const mzExe = new Uint8Array([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00, 0x04, 0x00, 0x00, 0x00]);
    const validPng = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);

    expect(detectMagicMime(svg)).toBeNull();
    expect(detectMagicMime(html)).toBeNull();
    expect(detectMagicMime(mzExe)).toBeNull();
    expect(validateMediaUpload(svg).valid).toBe(false);
    expect(validateMediaUpload(validPng)).toMatchObject({ valid: true, mimeType: "image/png" });
  });

  it("passes automated media health audit and builds traversal-safe R2 keys", () => {
    const health = auditMediaHealth();
    expect(health.healthy).toBe(true);
    expect(health.missingDiskFiles).toEqual([]);
    expect(health.duplicateChecksums).toEqual([]);
    expect(health.unapprovedPublicLeaks).toEqual([]);

    expect(buildSafeStorageKey("website", "../geocities", "../../evil name.png")).toBe(
      "exhibits/website/geocities/evil-name.png"
    );
    expect(typeof getR2ConfigStatus().configured).toBe("boolean");
  });
});
