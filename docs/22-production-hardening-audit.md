# 22 — Production Hardening Audit

**Date:** 2026-12-17  
**Baseline Commit:** `5fe5ba1` (Internet Memory Universe 2.0 & `/artifacts/[slug]` redesign)  
**Target Stack:** Next.js 16.5.2 (App Router, Turbopack), React 19, TypeScript 5.8, Tailwind CSS 4, Three.js / R3F, Supabase PostgreSQL.

## 1. Baseline Findings (Pre-Hardening)
- `npx tsc --noEmit`, `npm test` (11/11), `npm run build` (52 routes), and `npm run test:e2e` (10/10) passed at commit `5fe5ba1`.
- `eslint` reported 1 warning in `src/components/ui/avatar.tsx` (`@next/next/no-img-element`).
- **Critical Security Gaps Identified:**
  1. `/api/submissions` wrote directly with `SUPABASE_SERVICE_ROLE_KEY` without rate limiting, payload size limits, same-origin CSRF checks, honeypot/spam checks, or optional auth enforcement.
  2. `ReconstructionViewer.tsx` fell back to `srcDoc={entry.reconstructedHtml}` on the main application origin whenever `NEXT_PUBLIC_SANDBOX_ORIGIN` was unset.
  3. `next.config.ts` set `images: { unoptimized: true }` and lacked HTTP security headers / CSP for Node/`next start` deployments.
  4. `supabase/migrations/002_complete_schema_and_rls.sql` left several tables without RLS enabled and allowed overly permissive `submissions` inserts.
  5. `/api/archive/cdx` lacked SSRF URL validation, request timeouts, response caching, and rate limiting.
  6. `src/app/global-error.tsx` and `.github/workflows/ci.yml` were missing.

## 2. Changes Implemented
- **P0 Security:** Added `src/lib/security/url-guard.ts`, `src/lib/security/rate-limit.ts`, `src/lib/env.ts`, `supabase/migrations/003_security_hardening_rls.sql`, hardened `/api/submissions`, `/api/archive/cdx`, `ReconstructionViewer.tsx`, `vercel.json`, and `next.config.ts`.
- **P1 Performance & Reliability:** Enabled AVIF/WebP image optimization with explicit `remotePatterns`, GPU geometry sharing + disposal in `UniverseCanvas.tsx`, `visibilitychange` pausing, GPU/software-renderer detection in `device-capabilities.ts`, `src/app/api/vitals/route.ts` + `WebVitalsReporter.tsx`, and `src/app/global-error.tsx`.
- **P2 Responsiveness, SEO & CI:** Mobile touch-orbit lock toggle in `UniverseCanvas.tsx`, mobile `Contribute` nav link in `MuseumHeader.tsx`, `overflow-x-hidden` in `ArtifactAssemblage.tsx`, `metadataBase`/OpenGraph/Twitter metadata in `src/app/layout.tsx`, and `.github/workflows/ci.yml`.

## 3. Remaining Risks & Limitations
- Distributed rate limiting uses Upstash Redis REST when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set; otherwise it falls back to per-instance in-memory buckets.
- `NEXT_PUBLIC_SANDBOX_ORIGIN` must be provisioned as a separate cookie-free origin in production for live reconstruction iframes; when unset, the viewer fails closed.
- Database RLS migration `003_security_hardening_rls.sql` must be applied against a live Supabase instance and verified with real role JWTs (`VISITOR`, `CONTRIBUTOR`, `EDITOR`, `ADMIN`).
