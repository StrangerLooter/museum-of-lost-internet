# 75 — Search & Graph API Reference

**Date:** 2026-12-17

- **`GET /api/search`:** Zod-validated (`q <= 120`, `pageSize <= 24`), rate-limited (`60/min`), `Cache-Control: public, max-age=60, stale-while-revalidate=300`. Returns `{ results, totalCount, page, pageSize, totalPages, facets, suggestions }`.
- **`GET /api/graph`:** Zod-validated (`depth` `1..2`, `maxNodes` `4..32`), rate-limited (`60/min`), `Cache-Control: public, max-age=120, stale-while-revalidate=600`. Returns `{ nodes, edges, relationshipTypes, boundedDepth, maxNodes, truncated }`.
