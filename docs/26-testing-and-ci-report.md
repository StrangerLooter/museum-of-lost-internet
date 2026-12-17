# 26 — Testing & CI Report

## 1. Automated CI Workflow (`.github/workflows/ci.yml`)
- Triggers on `pull_request` and `push` to `main` with least-privilege `permissions: { contents: read }`.
- Runs:
  1. `npm ci --legacy-peer-deps`
  2. `npx tsc --noEmit`
  3. `npm run lint`
  4. `npm test` (Vitest unit & security tests)
  5. `npm run build` (Next.js production build)
  6. `npx playwright install --with-deps chromium`
  7. `npm run test:e2e` (Playwright E2E, responsive, security headers, & axe-core WCAG 2.2 AA)

## 2. Test Suites Added & Executed
- **Vitest (`src/lib/__tests__/`):**
  - `repository.test.ts` (5 tests)
  - `nebula.test.ts` (3 tests)
  - `cdx-client.test.ts` (3 tests)
  - `security.test.ts` (7 tests: SSRF URL guard, reconstruction slug & sandbox origin validation, CDX schema bounds, honeypot rejection, `/api/archive/cdx` SSRF `400`, `/api/submissions` CSRF `403` / payload limit `413` / demo mode `201` / rate limit `429`)
- **Playwright (`tests/e2e/museum.spec.ts`):**
  - Core route HTTP status & security header verification across 17 routes (Desktop Chrome & Mobile Chrome).
  - Unified search -> exhibit navigation flow.
  - Automated `axe-core` WCAG 2.2 AA scans.
  - Reconstruction Lab fail-closed verification when `NEXT_PUBLIC_SANDBOX_ORIGIN` is unset.
  - 320px horizontal overflow check and keyboard skip-link focus test.
  - Live API SSRF & XSS rejection checks.
