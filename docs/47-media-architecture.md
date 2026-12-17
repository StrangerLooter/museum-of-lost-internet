# 47 — Media Architecture

**Date:** 2026-12-17

## 1. Layered Architecture
- **Database Schema (`supabase/migrations/004_media_catalog_and_rls.sql`):** Normalized `media_sources`, `media_attributions`, `media_assets`, `media_derivatives`, and `exhibit_media` with RLS restricting `SELECT` to `public_display = TRUE AND verification_status = 'VERIFIED'`.
- **Ingestion & Security (`src/lib/media/pipeline.ts`, `src/lib/media/r2-storage.ts`):** Magic-byte inspection (`detectMagicMime`) rejecting SVG/HTML/XML/MZ/ELF, SHA-256 deduplication, traversal-safe keys (`buildSafeStorageKey`), and fail-closed R2 checks.
- **Presentation (`src/components/media/`):**
  - `ExhibitMediaFigure.tsx`: Next.js `<Image>` with intrinsic dimensions, `object-contain` aspect preservation, license/class badges, and Commons provenance link.
  - `HistoricalGallery.tsx`: Multi-image thumbnail switcher, `←`/`→` keyboard stepping, `Escape`-closable full-resolution lightbox, and `ArchivalEvidencePlaceholder` fallback.
  - `HistoricalVideoPlayer.tsx`: Responsive `aspect-video` HTML5 video with poster, captions `<track>`, zero autoplay, and attribution.
- **3D Universe Integration (`src/lib/nebula/exhibit-adapter.ts`, `ExhibitInformationPanel.tsx`):** Attaches `thumbnailUrl` metadata so images load lazily inside the HTML inspector panel when an exhibit is selected, avoiding GPU texture bloat.
