# 14 — Testing & Quality Assurance Strategy

## 1. Testing Pyramid & Tooling

| Layer | Tooling | Scope & Gate Criteria |
| :--- | :--- | :--- |
| **Unit & Domain Logic** | **Vitest** | Date precision parsing, Wayback CDX response normalization, Zod schemas, provenance rules (`>= 85%` coverage on `src/lib/domain/`). |
| **Component & Integration** | **Vitest + React Testing Library** | Filter state, timeline navigation, search facets, 2D fallback rendering when WebGL is mocked/unavailable. |
| **API & Database** | **Vitest + Ephemeral Postgres** | RLS policy enforcement, editorial status transitions, rate-limit behavior, SQL FTS queries. |
| **End-to-End (E2E)** | **Playwright** | Critical user journeys across Chromium, Firefox, WebKit, and mobile viewports (`375x812`). |
| **Accessibility** | **axe-core (`@axe-core/playwright`)** | Automated WCAG 2.2 AA scan on all primary routes in CI (`0` critical/serious violations). |
| **Performance** | **Lighthouse CI** | PR checks against staging: Performance `>= 90` (2D), Accessibility `>= 95`, CLS `<= 0.1`. |
| **Security** | **Playwright + Header Assertions** | Verify sandbox `<iframe>` lacks `allow-same-origin`, CSP headers present, unauthenticated admin routes return `401/403`. |

---

## 2. Phase Completion Gates

No milestone is marked complete until:
1. All unit, integration, and E2E tests pass in CI.
2. `axe-core` reports zero serious/critical accessibility violations.
3. Bundle budgets (`<= 150 KB` initial 2D JS) and Core Web Vitals targets pass on staging.
4. Manual keyboard-only and screen-reader smoke test passes for new interactive UI.
