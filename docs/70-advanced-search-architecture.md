# 70 — Advanced Search Architecture

**Date:** 2026-12-17  
**Modules:** `src/lib/search/search-types.ts`, `src/lib/search/search-service.ts`, `src/app/api/search/route.ts`, `src/app/search/page.tsx`.

- Indexes all 6 entity types (`website`, `artifact`, `community`, `era`, `event`, `claim`) from the canonical museum domain layer without duplicating data.
- Enforces `assertDatabaseReadyForMode()` so `production_db` mode fails closed when unconfigured.
- Provides real-index suggestions (zero fabricated trending searches), URL-persisted filters, server-side pagination (`pageSize <= 24`), and `robots: { index: false, follow: true }`.
