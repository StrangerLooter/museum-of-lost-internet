# 24 — Security Audit & Hardening Report

## 1. Threat Model Summary
Key attack surfaces evaluated:
1. Unauthenticated/unbounded database writes via `/api/submissions`.
2. SSRF and upstream abuse via `/api/archive/cdx`.
3. Untrusted HTML/JS execution on the main museum origin in `/laboratory/[slug]`.
4. Missing/permissive Supabase RLS policies.
5. Missing CSP and transport/frame security headers.

## 2. Controls Implemented
- **Submission API (`src/app/api/submissions/route.ts`):**
  - Enforces `Content-Type: application/json`, 16 KB body limit (`413`), same-origin `Origin`/`Host` CSRF check (`403`), sliding-window rate limit (`5 req/60s`, `429` + `Retry-After`), honeypot field (`websiteHp`), strict `http://`/`https://` + anti-SSRF URL validation, optional Supabase Bearer auth (`SUBMISSIONS_REQUIRE_AUTH=true`), server-generated `serverContributorRef`, and explicit `mode: "production" | "demonstration"` + `persisted: boolean`.
- **Wayback CDX API (`src/app/api/archive/cdx/route.ts` & `src/lib/archive/cdx-client.ts`):**
  - Blocks private/loopback/link-local IPs and non-HTTP protocols (`validateExternalHttpUrl`).
  - Caps `limit <= 100`, restricts `collapse` to an explicit allowlist, enforces 8s `AbortSignal.timeout`, deduplicates in-flight requests, caches responses for 15 minutes (max 200 entries), rate-limits at `20 req/60s`, and returns sanitized error messages without stack traces.
- **Reconstruction Laboratory (`src/components/ReconstructionViewer.tsx`):**
  - **Fail-closed:** Removed `srcDoc` fallback completely. When `NEXT_PUBLIC_SANDBOX_ORIGIN` is unset or invalid (or `isValidReconstructionSlug` fails), no `<iframe>` is rendered; users see a security notice and can inspect static escaped markup read-only.
  - When configured, renders `<iframe src={crossOriginSrc} sandbox="allow-scripts" referrerPolicy="no-referrer" />` without `allow-same-origin`.
- **Database RLS (`supabase/migrations/003_security_hardening_rls.sql`):**
  - Forward-only migration enabling RLS on all remaining tables, protecting `users` and `contributors` from public reads, restricting `submissions` inserts to `authenticated` + contributor ownership, and restricting `editorial_reviews` to `EDITOR`/`ADMIN` roles.
- **Security Headers (`next.config.ts` & `vercel.json`):**
  - Configured `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Strict-Transport-Security` (Vercel).

## 3. Remaining Risks & Limitations
- CSP currently retains `'unsafe-inline'` and `'unsafe-eval'` / `'wasm-unsafe-eval'` for Next.js hydration and Spline runtime compatibility; migrating to nonce-based CSP middleware is recommended as a follow-up.
- Without `UPSTASH_REDIS_REST_URL`, rate limiting is per-serverless-instance in memory.
- This assessment reflects verified code-level controls and automated unit/E2E checks; it does not replace an external penetration test or live Supabase RLS role test.
