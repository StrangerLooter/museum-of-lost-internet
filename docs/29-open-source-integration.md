# 29 — Open-Source Integration & Licensing Analysis

**Date:** 2026-12-17  
**Scope:** Selective pattern and capability integration compatible with Next.js 16, React 19, TypeScript, and our existing archival architecture.

---

## 1. License & Intellectual Property Matrix

| Source | License | Can Copy Code? | Can Copy Data? | Approved Integration Strategy |
|---|---|---|---|---|
| `laurencedeer/the-history-of-the-internet` | Unspecified (All Rights Reserved) | **No** | **No** | Study UI/keyboard drawer patterns only; write 100% original TypeScript + verified citations |
| `internetarchive/openlibrary` | `AGPL-3.0` | **No** | Metadata API via IA public endpoints only | Adopt FRBR Work/Edition separation & authority IDs (`wikidataId`, `archiveOrgId`) cleanly in TypeScript |
| `Villy-P/the-silk-roads` | `MIT` | Conceptually (Vue → React rewrite) | **No** (Silk Roads assets irrelevant) | Adopt node-by-node **Memory Trails** storytelling UX in original React 19 components |
| `kaorahi/patched-historical-atlas` | `MIT` (patch layer only) | **No** (tied to `twha5` DOM) | **No** | Re-implement bookmarkable URL state, period bars, and keyboard/touch scrubbing in React |
| `aourednik/historical-basemaps` | `GPL-3.0` | **No** (copyleft) | **No** (copyleft + pre-modern focus) | Adopt `index.json` manifest + precision-tier metadata pattern using **Public Domain Natural Earth** geometry (`1969–2026`) |
| `akamhy/waybackpy` | `MIT` | Python → TS pattern | N/A | Port CDX query parameter discipline & backoff patterns into `src/lib/archive/cdx-client.ts` |
| `oduwsdl/archivenow` | `MIT` | Python → TS pattern | N/A | Inform future multi-archive Preservation Engine (Memento URI verification) |
| `wimpysworld/ia-get` | `MIT` | Rust → Node script pattern | N/A | Inform SHA-256 checksum verification & resumable asset-ingestion CLI for Cloudflare R2 |

---

## 2. Concrete Architectural Integrations

### 2.1 Internet History Atlas (Integrated into `/timeline` or `/discover`)
Instead of inflating the top-level navigation, integrate a lazy-loaded **Internet History Atlas** panel/tab inside `/timeline` (and cross-linked from `/discover`):
- **Base Geometry:** Public Domain Natural Earth `110m` TopoJSON/GeoJSON (~100 KB gzipped, lazy-loaded only when Atlas view is opened).
- **Manifest-Driven Progressive Loading:** Adopt the `index.json` manifest pattern (`eraSlug`, `year`, `nodes[]`) so era switches fetch only lightweight JSON slices.
- **Bookmarkable State (`patched-historical-atlas` pattern):** Sync `?year=1998&era=1996-2000-commercial-boom&focus=geocities` with `URLSearchParams` so any map state is shareable.
- **Keyboard & Touch Accessibility:** `[` / `]` to step years, `←` / `→` to step eras, plus an accessible HTML table/list of geographic origins alongside the map (WCAG 2.2 AA).

### 2.2 Memory Trails (`the-silk-roads` pattern)
Add **Memory Trails** as curated journeys inside `/discover` (and linked from `/museum`):
- Guided 4–6 stop tours with progress persistence in `localStorage` (extending `src/lib/passport/`).
- Each stop links directly to `/archive/[slug]`, `/artifacts/[slug]`, or `/communities/[slug]`.

### 2.3 Catalog & Search Indexing (`openlibrary` pattern)
- Add optional `authorityIds` (`wikidataId`, `archiveOrgId`, `rfcNumber`) to `LostWebsite` and `HistoricalEvent`.
- In future Supabase PostgreSQL integration, maintain a flattened `search_documents` materialized view / `tsvector` index updated asynchronously on editorial approval (mirroring Open Library's `solr-updater` separation between canonical relational tables and flattened search documents).

### 2.4 Preservation & Checksum Pipeline (`waybackpy` / `archivenow` / `ia-get` patterns)
- Add a standalone Node/TypeScript ingestion script (`scripts/verify-archive-assets.ts` in a future phase) that verifies Wayback CDX availability, computes SHA-256 hashes of downloaded archival screenshots, and uploads them to Cloudflare R2 with provenance metadata.

---

## 3. Performance & Security Guardrails

- **Bundle Budget:** Map rendering (e.g., lightweight D3-geo / SVG projection or `topojson-client` without heavy WebGL map tiles) must be dynamically imported (`next/dynamic`, `ssr: false`) so 2D routes stay within the 150 KB gzipped target.
- **No External Map Tile Trackers:** Rendering Public Domain Natural Earth SVG/TopoJSON locally avoids third-party tile-server tracking, CSP expansion, and external downtime.
- **Strict Provenance:** Every geographic point and trail stop must cite a verified source in `SourceCitation[]`.
