# 58 — Production Readiness Audit (M15)

**Date:** 2026-12-17  
**Baseline:** Next.js 16.5.2, React 19, TypeScript, Tailwind CSS v4, Vitest, Playwright.

## 1. Implemented & Verified Locally
- **Explicit Data Modes (`src/lib/env.ts`):** `MUSEUM_DATA_MODE` (`fixture | local_db | production_db | test`) with fail-closed `assertDatabaseReadyForMode()`.
- **Provider-Neutral Repository (`src/lib/domain/repository.ts`):** `CatalogRepository` and `SubmissionRepository` interfaces decouple domain logic from database drivers.
- **RBAC (`src/lib/security/rbac.ts`):** Server-side `VISITOR | CONTRIBUTOR | EDITOR | ADMIN` role hierarchy and permission matrix.
- **Health & Security Endpoints:** `/api/health`, `/api/submissions` (fail-closed in `production_db`), `/api/media`, `/api/claims`, `/api/archive/cdx`, `/api/vitals`.
- **Fail-Closed Sandbox:** `ReconstructionViewer.tsx` blocks main-origin execution when `NEXT_PUBLIC_SANDBOX_ORIGIN` is unset.

## 2. Production Blockers Awaiting Owner Approval & Provisioning
1. **Database Provider Approval:** Owner has not yet approved Supabase vs. Neon vs. alternative PostgreSQL.
2. **Database Migrations Execution:** `001` through `005` are ready in `supabase/migrations/` but unapplied to a live database.
3. **Object Storage:** Cloudflare R2 credentials (`R2_*`) not yet provisioned; public media currently served from `public/media/exhibits/`.
4. **Cross-Origin Reconstruction Sandbox:** Separate cookie-free `NEXT_PUBLIC_SANDBOX_ORIGIN` host not yet provisioned.
5. **Distributed Rate Limiting:** `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` unset (in-memory fallback active locally).
