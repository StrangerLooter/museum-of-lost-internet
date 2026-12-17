# 64 — Monitoring & Observability

**Date:** 2026-12-17

- **Operational Health Endpoint (`GET /api/health`):** Reports `dataMode`, `databaseConfigured`, `r2Configured`, `sandboxConfigured`, `mediaHealthy`, and `knowledgeHealthy` with `Cache-Control: no-store` (zero secrets exposed).
- **Web Vitals Telemetry (`WebVitalsReporter.tsx` → `POST /api/vitals`):** Privacy-preserving LCP, INP, CLS, FCP, and TTFB reporting without PII or cookies.
- **Error Boundaries:** `src/app/global-error.tsx` and route error handling prevent unhandled crashes from exposing stack traces.
