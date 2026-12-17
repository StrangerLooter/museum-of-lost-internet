# 19 — Existing Repository Audit

**Repository**: `https://github.com/StrangerLooter/museum-of-lost-internet`  
**Audit Date**: 2026-12-17  
**Head Commit**: `b3a42ad` (`feat: add Milestone 2 /contribute moderation flow, Milestone 3 /laboratory sandboxed reconstructions, and Vercel security headers`)

---

## 1. Executive Audit Summary

The repository is an active **Next.js 16.5.2 (App Router) + React 19 + TypeScript + Tailwind CSS v4** application with 47 compiled routes, 18 planning documents, a partial PostgreSQL migration, unit tests, and Playwright + `axe-core` E2E tests.

The core 2D museum routes, domain models, and initial 3D/interactive components work cleanly, **but several critical gaps separate the current prototype from production readiness**:
1. **P0 — Security**: `ReconstructionViewer` renders reconstructed HTML via `iframe srcDoc` on the main origin rather than a dedicated cookieless cross-origin sandbox domain.
2. **P0 — Persistence & Auth**: `ContributePortal` uses `localStorage`, `repository.ts` reads static `seed.ts` arrays, and `001_initial_schema.sql` omits `reconstructions`, `users`, `submissions`, `editorial_reviews`, and RLS policies.
3. **P1 — Broken Lint Script**: `npm run lint` executes `next lint`, which was removed in Next.js 16 and exits with code `1`.
4. **P1 — Performance & 3D**: `MuseumSpotlightHero` defaults `show3D` to `true`; `next.config.ts` sets `images.unoptimized: true`; `3d-orbit-gallery.tsx` renders 160 individual `<mesh>` nodes with continuous `useFrame` instead of `InstancedMesh` + `frameloop="demand"`.
5. **P2 — Dead Code & Missing App Router Boundaries**: `EditorialReviewPreview.tsx` is unused; `app/error.tsx`, `app/not-found.tsx`, `app/sitemap.ts`, and `app/robots.ts` are missing; `discover/page.tsx` uses `Math.random()` inside a statically prerendered route.

---

## 2. Build & Verification Baseline (Observed)

| Check | Command | Result | Details |
| :--- | :--- | :--- | :--- |
| **TypeScript** | `npx tsc --noEmit` | **PASS** (`0`) | Zero type errors across `src/` |
| **Linting** | `npm run lint` | **FAIL** (`1`) | `next lint` removed in Next.js 16; errors with `no such directory: .../lint` |
| **Unit Tests** | `npm test` (`vitest run`) | **PASS** (`0`) | 2 files, **8/8 tests** passed (`repository.test.ts`, `cdx-client.test.ts`) |
| **Production Build** | `npm run build` | **PASS** (`0`) | 47 routes compiled cleanly (`45` static/SSG + `2` dynamic) |
| **E2E & WCAG 2.2 AA** | `npx playwright test --workers=2` | **PASS** (`0`) | **8/8 tests** passed (Desktop Chrome + Mobile Pixel 5, `0` critical/serious `axe-core` violations) |

---

## 3. Complete Feature Inventory

| Feature | Classification | Supporting Files | Key Gaps |
| :--- | :--- | :--- | :--- |
| **Homepage & Entrance** | **Implemented, needs improvement** | `src/app/page.tsx`, `src/components/MuseumSpotlightHero.tsx`, `VoicesMarquee.tsx`, `card-stack.tsx` | `show3D` defaults to `true`, loading Spline runtime upfront on `/` |
| **Lost Websites Archive** | **Implemented, needs improvement** | `src/app/archive/page.tsx`, `src/app/archive/[slug]/page.tsx`, `three-d-folder.tsx` | Backed by static `seed.ts`; no real screenshot media assets yet |
| **Time Machine & Eras** | **Implemented and verified** | `src/app/timeline/page.tsx`, `src/app/eras/page.tsx`, `src/app/eras/[slug]/page.tsx`, `ScrollEraStory.tsx`, `bubble-poster-band.tsx` | Static seed events; lacks interactive technology-to-event graph view |
| **Artifacts & Communities** | **Implemented, needs improvement** | `src/app/artifacts/**`, `src/app/communities/**`, `carousel-stacked.tsx`, `RetroGuestbook.tsx` | Guestbook is `localStorage`-only; artifacts lack real image media |
| **Search & Discovery** | **Implemented, needs improvement** | `src/app/search/page.tsx`, `src/app/discover/page.tsx`, `RememberCards.tsx`, `repository.ts` | Substring matching in-memory; `/discover` `Math.random()` runs at SSG build time |
| **Museum Hub & 3D** | **Partially implemented** | `src/app/museum/page.tsx`, `splite.tsx`, `3d-orbit-gallery.tsx`, `MuseumPassportBadge.tsx` | 160 individual `<mesh>` nodes; no `frameloop="demand"`; `webglcontextlost` listener not cleaned up |
| **Reconstruction Lab** | **Partially implemented / Prototype** | `src/app/laboratory/**`, `ReconstructionViewer.tsx`, `reconstructions.ts` | Uses `srcDoc` on main origin instead of separate cookieless sandbox domain |
| **Contribution System** | **Partially implemented / Prototype** | `src/app/contribute/page.tsx`, `ContributePortal.tsx`, `schemas.ts` | `localStorage`-only; no auth, RBAC, server endpoints, or file uploads; `EditorialReviewPreview.tsx` is dead code |
| **Wayback CDX Client** | **Partially implemented** | `src/lib/archive/cdx-client.ts` | Client & unit tests exist, but no server-side ingestion worker or DB capture persistence |
| **Database & Auth** | **Planned, not integrated** | `supabase/migrations/001_initial_schema.sql` | Missing 10 tables from `07-database-design.md`, no RLS policies, no Supabase client |
| **AI Services** | **Planned, not implemented** | — | No `AIService` adapter or provider integration yet |

---

## 4. Database & Schema Discrepancies

Comparing `supabase/migrations/001_initial_schema.sql` against `docs/07-database-design.md` and `src/lib/domain/types.ts`:
- **Missing Tables in SQL Migration**: `reconstructions`, `reconstruction_sources`, `event_websites`, `event_technologies`, `entity_categories`, `entity_tags`, `users`, `contributors`, `submissions`, `editorial_reviews`.
- **Missing DB Mechanisms**: No `tsvector` trigger on `websites` to keep `search_vector` updated; zero Row-Level Security (RLS) policies defined.
- **Type Mismatches**: `src/lib/domain/types.ts` models `eraSlugs`, `technologies`, `tags`, and `notableFeatures` inline on `LostWebsite`, whereas SQL normalizes them into junction tables.

---

## 5. Stale Documentation Audit

| Document | Status | Required Update |
| :--- | :--- | :--- |
| `01-project-discovery.md` | **Stale** | Still states scratch directory is empty / greenfield |
| `06-technical-architecture.md` | **Partially Stale** | Lists Vercel/Supabase/R2 as active; actual code uses static `seed.ts` |
| `07-database-design.md` | **Incomplete Alignment** | Needs alignment with `001_initial_schema.sql` missing tables & RLS |
| `09-3d-experience-architecture.md` | **Diverged** | Documents `frameloop="demand"` and `InstancedMesh`, not yet applied in `3d-orbit-gallery.tsx` |
| `11-performance-strategy.md` | **Unenforced** | No bundle analyzer or Lighthouse CI enforced yet |
| `12-security-strategy.md` | **Diverged** | Documents cross-origin sandbox domain, but code uses `srcDoc` |
| `15-development-roadmap.md` | **Stale** | Superseded by M1–M10 execution plan in `20-implementation-execution-plan.md` |
| `18-open-questions.md` | **Partially Obsolete** | Workspace & initial 14-exhibit scope questions are already resolved |
