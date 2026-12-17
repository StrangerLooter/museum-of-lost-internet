# 65 — Production Deployment Runbook

**Date:** 2026-12-17

1. **Pre-Deploy Quality Gates (`.github/workflows/ci.yml`):** `npm ci --legacy-peer-deps`, `tsc --noEmit`, `eslint .`, `vitest run`, `next build`, and `playwright test`.
2. **Database Migrations:** Apply `001` through `005` manually against staging first, verify RLS policies, then promote to production (never auto-run destructive migrations).
3. **Environment Separation:** Keep staging/preview keys isolated from production `SUPABASE_SERVICE_ROLE_KEY`, `R2_SECRET_ACCESS_KEY`, and `MUSEUM_EDITOR_TOKEN`.
4. **Post-Deploy Verification:** Query `GET /api/health` (expect HTTP `200`, `databaseConfigured: true`, `mediaHealthy: true`, `knowledgeHealthy: true`) and test `/laboratory/[slug]` cross-origin isolation.
5. **Rollback:** Instant Vercel deployment rollback to previous verified build + restore from pre-migration database snapshot if schema changed.
