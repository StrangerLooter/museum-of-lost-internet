# 30 — Historical Enrichment & Integration Roadmap

**Date:** 2026-12-17  
**Status:** Proposed Plan (awaiting user approval before implementation)

---

## 1. Prioritized Implementation Phases

| Phase | Initiative | Priority | Effort | Dependencies |
|---|---|---|---|---|
| **P1** | **Domain & Seed Enrichment (`GeographicOrigin`, `AuthorityIdentifiers`, `MemoryTrail`)** | High | Small | `src/lib/domain/types.ts`, `src/lib/domain/schemas.ts`, `src/lib/data/seed.ts` |
| **P2** | **Memory Trails Experience inside `/discover` & Passport Integration** | High | Medium | P1, `src/app/discover/page.tsx`, `src/lib/passport/` |
| **P3** | **Internet History Atlas (Lazy-Loaded Natural Earth SVG/TopoJSON Map in `/timeline`)** | Medium | Medium | P1, `topojson-client` (MIT) or pre-projected SVG, `src/app/timeline/page.tsx` |
| **P4** | **3D Internet Memory Universe Geographic & Trail Connections** | Medium | Small | P1, `src/lib/nebula/exhibit-adapter.ts` |
| **P5** | **Supabase Forward Migration (`004_geographic_and_trails.sql`) & Search Materialized Index** | Medium | Medium | P1, live Supabase instance |
| **P6** | **Preservation Asset Ingestion & SHA-256 Verification CLI (`ia-get` / `archivenow` patterns)** | Low | Medium | Cloudflare R2 credentials |

---

## 2. File-Level Implementation Plan (Phases P1–P3)

1. **`src/lib/domain/types.ts` & `src/lib/domain/schemas.ts`**
   - Add `GeographicOrigin`, `AuthorityIdentifiers`, `MemoryTrail`, and `MemoryTrailStop` interfaces + Zod schemas.
2. **`src/lib/data/seed.ts` & `src/lib/data/trails.ts`** (new)
   - Attach verified `GeographicOrigin` and `AuthorityIdentifiers` to existing flagship websites/events (e.g., ARPANET/UCLA, CERN, NCSA, Stanford/Yahoo!, Beverly Hills/GeoCities, San Francisco/LiveJournal).
   - Add 3 curated `MemoryTrail` records with primary-source citations.
3. **`src/lib/domain/repository.ts`**
   - Add `getMemoryTrails()`, `getMemoryTrailBySlug(slug)`, and geographic query helpers.
4. **`src/components/MemoryTrailsSection.tsx` & `src/app/discover/page.tsx`**
   - Interactive trail stepper with progress indicator, keyboard navigation, and direct links to exhibits.
5. **`src/components/atlas/InternetHistoryAtlas.tsx` & `src/app/timeline/page.tsx`**
   - Dynamically imported (`ssr: false`) Public Domain Natural Earth map with URL-bookmarkable `?year=&era=` state, `[`/`]` keyboard year stepping, era filter, and accessible HTML origin table fallback.

---

## 3. Risks, Dependencies & Mitigations

- **License Contamination Risk:** Strictly exclude `GPL-3.0` (`historical-basemaps`, `wayback`, `waybacktweets`) and `AGPL-3.0` (`openlibrary`) code/data. Use Public Domain Natural Earth + MIT packages only.
- **Historical Coordinate Inaccuracy:** Tag every coordinate with `precision` (`EXACT_SITE` vs `CITY` vs `COUNTRY`) and cite institutional sources.
- **Bundle Size Bloat:** Keep Atlas geometry under ~100 KB gzipped and lazy-load only when the user opens Atlas mode on `/timeline`.

---

## 4. Testing & Acceptance Criteria

- **Unit Tests (`vitest`):** Validate all `GeographicOrigin` coordinates (`lat` in `[-90, 90]`, `lng` in `[-180, 180]`), `MemoryTrail` stop slug integrity, and Zod schema validation.
- **E2E & Accessibility (`playwright` + `axe-core`):** Verify `/discover` Memory Trails navigation, `/timeline` Atlas toggle + keyboard year stepping (`[` / `]`), URL state bookmarkability, 320px zero-overflow, and 0 critical/serious WCAG 2.2 AA violations.
- **Build & Type Checks:** `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e` must all pass.
