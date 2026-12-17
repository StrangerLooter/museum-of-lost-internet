# 67 — Production Security Audit (M15)

**Date:** 2026-12-17

- **Fail-Closed Controls Verified:**
  - `ReconstructionViewer.tsx`: Never falls back to `srcDoc` on main origin when `NEXT_PUBLIC_SANDBOX_ORIGIN` is unset.
  - `POST /api/submissions`: Enforces same-origin check, 16 KB body limit, rate limiting, SSRF URL guard, and returns HTTP `503` in `production_db` mode if DB credentials are missing.
  - `PATCH /api/media` & `PATCH /api/claims`: Fail closed (`401`/`503`) unless server-side `MUSEUM_EDITOR_TOKEN` is configured and matched.
  - `src/lib/security/rbac.ts`: Server-side `VISITOR | CONTRIBUTOR | EDITOR | ADMIN` permission matrix.
  - `src/lib/media/pipeline.ts`: Magic-byte allowlist rejects SVG/HTML/XML/MZ/ELF uploads.
- **Remaining Risks:** Live Supabase RLS execution with real JWTs, Upstash Redis distributed rate limiting, and nonce-based CSP tightening remain unverified until cloud infrastructure is provisioned.
