# 45 — M13-B Media Integration Execution Plan

**Date:** 2026-12-17  
**Baseline:** M13-A complete (`museum-media-workbench/` with 28 manifest entries: 17 collected, 16 verified public, 1 quarantined `GPLv3`, 11 reference/pending).

## 1. Execution Sequence
1. **Asset Processing & Health Pipeline (`src/lib/media/pipeline.ts`, `src/lib/media/r2-storage.ts`):**
   - Magic-byte signature validation (`JPEG`, `PNG`, `GIF`, `WebP`, `MP4`, `WebM`) rejecting executable/SVG/HTML payloads.
   - SHA-256 deduplication and idempotent manifest verification.
   - Cloudflare R2 configuration guard (`isR2Configured()`, safe key builder, never simulating cloud uploads when env vars are missing).
   - Automated health audit (`auditMediaHealth()`) feeding `docs/46-media-system-health-report.md`.
2. **Reusable Media Component System:**
   - `HistoricalGallery.tsx` (multi-image gallery, thumbnail switcher, keyboard `←`/`→` + `Escape` lightbox zoom, attribution, and honest `ArchivalEvidencePlaceholder`).
   - `HistoricalVideoPlayer.tsx` (accessible responsive `<video>` with poster, keyboard controls, captions `<track>`, no autoplay).
3. **Full Route & 3D Integration:**
   - Upgrade `/archive/[slug]` and `/eras/[slug]` to use `HistoricalGallery`.
   - Wire `thumbnailUrl` from `getPrimaryMediaForExhibit` into `src/lib/nebula/exhibit-adapter.ts` and `ExhibitInformationPanel.tsx` for lazy, panel-only thumbnail loading.
   - Add real asset file download in `ArtifactAssemblage.tsx` when `verifiedMedia.publicUrl` exists.
4. **Editorial Media API (`src/app/api/media/route.ts`):**
   - `GET`: public verified media list + non-sensitive health counts.
   - `PATCH`: fail-closed (`401`/`403`) server-authorized editorial metadata/approval endpoint.
5. **Testing & Documentation (`docs/46`–`docs/49`):**
   - `tsc`, `eslint`, `vitest` (pipeline + security + manifest), `next build`, and `playwright` (gallery, image `naturalWidth > 0`, API auth, WCAG 2.2 AA).
