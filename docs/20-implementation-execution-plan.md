# 20 — Implementation Execution Plan (M1–M10)

## 1. Dependency Graph

```mermaid
flowchart LR
    M1[M1: Repo Stabilization & Lint/Boundaries] --> M2[M2: Architecture & Data-Layer Hardening]
    M2 --> M3[M3: Homepage & Museum UX Refinement]
    M2 --> M4[M4: Historical Archive & Supabase DB]
    M4 --> M5[M5: Timeline, Search & Discovery]
    M4 --> M6[M6: Artifacts & Communities]
    M4 --> M7[M7: Auth & Editorial Contribution]
    M3 --> M8[M8: 3D Optimization & Instancing]
    M7 --> M9[M9: Isolated Reconstruction Lab]
    M8 --> M10[M10: AI Services, QA & Production Release]
    M9 --> M10
```

---

## 2. Prioritized Issue & Ticket List

| Ticket | Severity | Milestone | Summary |
| :--- | :--- | :--- | :--- |
| **MLI-001** | **P1** | M1 | Replace broken `next lint` script with ESLint 9 + `eslint-config-next` |
| **MLI-002** | **P2** | M1 | Delete dead `src/components/EditorialReviewPreview.tsx` |
| **MLI-003** | **P2** | M1 | Add `src/app/error.tsx`, `src/app/not-found.tsx`, `sitemap.ts`, `robots.ts` |
| **MLI-004** | **P1** | M2 | Introduce `MuseumRepository` interface (`seed` + `postgres` adapters) |
| **MLI-005** | **P1** | M3 | Default `MuseumSpotlightHero` `show3D` to `false` (2D-first LCP) + capability gate |
| **MLI-006** | **P2** | M3 | Fix `/discover` `Math.random()` SSG caching via client/dynamic randomizer |
| **MLI-007** | **P0** | M4 | Complete `002_complete_schema_and_rls.sql` + Supabase seed script + CDX worker |
| **MLI-008** | **P1** | M4 | Configure Cloudflare R2 + `next.config.ts` image optimization for real screenshots |
| **MLI-009** | **P0** | M7 | Replace `localStorage` in `ContributePortal.tsx` with Supabase Auth + Server Actions + RBAC |
| **MLI-010** | **P1** | M8 | Refactor `3d-orbit-gallery.tsx` to `InstancedMesh`, `frameloop="demand"`, and listener cleanup |
| **MLI-011** | **P0** | M9 | Migrate `ReconstructionViewer.tsx` from `srcDoc` to dedicated cross-origin sandbox domain |
| **MLI-012** | **P2** | M10 | Add provider-agnostic `AIService` adapter, Lighthouse CI, and RUM `web-vitals` |

---

## 3. Milestone Breakdown

### M1 — Repository Verification & Stabilization
- **Objective**: Fix broken linting, remove dead code, add App Router error/SEO boundaries.
- **Exact Files**:
  - `package.json`: install `eslint` + `eslint-config-next`, update `"lint": "eslint ."`.
  - `src/components/EditorialReviewPreview.tsx`: **delete** (superseded by `ContributePortal.tsx`).
  - **New**: `src/app/error.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`.
- **Acceptance Criteria**: `npm run lint`, `tsc --noEmit`, `npm test`, `npm run build`, and Playwright all exit `0`.

### M2 — Architecture & Data-Layer Hardening
- **Objective**: Decouple domain queries from static `seed.ts` behind an async `MuseumRepository` interface.
- **Exact Files**:
  - `src/lib/domain/repository.ts`: refactor synchronous exports into async repository methods with a `SeedMuseumRepository` implementation.
  - `src/lib/domain/types.ts` & `schemas.ts`: align field names with SQL schema.

### M3 — Homepage & Museum Experience Refinement
- **Objective**: Enforce 2D-first LCP on `/` and fix static random behavior on `/discover`.
- **Exact Files**:
  - `src/components/MuseumSpotlightHero.tsx`: default `show3D` to `false` (or load only after idle/opt-in); respect `navigator.connection.saveData`.
  - `src/app/discover/page.tsx`: move random exhibit selection to a lightweight client button or dynamic route.

### M4 — Historical Archive & Database Integration
- **Objective**: Connect Supabase PostgreSQL + R2 media + server-side CDX ingestion.
- **Exact Files**:
  - **New**: `supabase/migrations/002_complete_schema_and_rls.sql` (adds `reconstructions`, `users`, `contributors`, `submissions`, `editorial_reviews`, junction tables, `tsvector` trigger, and RLS).
  - **New**: `src/lib/db/supabase-repository.ts`, `src/lib/archive/ingestion-worker.ts`.
  - `next.config.ts`: configure `images.remotePatterns` for Cloudflare R2 instead of `unoptimized: true`.

### M5 — Timeline, Search & Discovery Improvements
- **Objective**: Back `/search` with Postgres `tsvector` + `pg_trgm` and enrich `/timeline` cross-links.
- **Exact Files**: `src/app/search/page.tsx`, `src/app/timeline/page.tsx`, `src/lib/domain/repository.ts`.

### M6 — Artifact & Community Systems
- **Objective**: Deliver real curated screenshot assets from R2 and persist community guestbook entries via moderated DB records.
- **Exact Files**: `src/app/artifacts/**`, `src/app/communities/**`, `src/components/RetroGuestbook.tsx`.

### M7 — Authentication & Editorial Contribution Workflow
- **Objective**: Replace `ContributePortal` `localStorage` prototype with Supabase Auth, RBAC (`CONTRIBUTOR`, `EDITOR`, `ADMIN`), Server Actions, and R2 pre-signed uploads.
- **Exact Files**: `src/components/ContributePortal.tsx`, `src/app/contribute/page.tsx`, **New**: `src/app/api/submissions/route.ts`.
- **Security**: Server-side Zod validation, RLS, rate limiting, and MIME/magic-byte upload checks.

### M8 — 3D Rendering Optimization & Environmental Experiences
- **Objective**: Eliminate 160 individual draw calls and continuous idle rendering in `3d-orbit-gallery.tsx`.
- **Exact Files**:
  - `src/components/ui/3d-orbit-gallery.tsx`: convert to `<instancedMesh>`, use `frameloop="demand"` (invalidate only on orbit/interaction), clean up `webglcontextlost` listener on unmount, and wrap in shared `SceneCapabilityGate`.

### M9 — Secure Reconstruction Laboratory
- **Objective**: Replace `srcDoc` with a dedicated cookieless cross-origin sandbox domain (`NEXT_PUBLIC_SANDBOX_ORIGIN`).
- **Exact Files**:
  - `src/components/ReconstructionViewer.tsx`: load `src={`${sandboxOrigin}/reconstructions/${entry.slug}`}` instead of `srcDoc`; enforce `sandbox="allow-scripts"`.
  - `src/lib/data/reconstructions.ts`: migrate records to `reconstructions` + `reconstruction_sources` DB tables.

### M10 — AI Services, Comprehensive QA & Production Release
- **Objective**: Add provider-agnostic `AIService` adapter, Lighthouse CI budgets (`<= 150 KB` initial 2D JS), and `web-vitals` RUM.
- **Exact Files**: **New**: `src/lib/ai/ai-service.ts`, `src/components/WebVitalsReporter.tsx`.
