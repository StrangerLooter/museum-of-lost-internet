# 69 — M16 Existing Search, Discovery & M15 Dependency Audit

**Date:** 2026-12-17

## 1. M15 Dependency Check
- `MUSEUM_DATA_MODE` defaults to `"fixture"` locally; database provider selection (**Supabase vs. Neon**) is awaiting owner approval in `docs/60-recommended-infrastructure-architecture.md`.
- Migrations `001`–`005` (including GIN full-text search indexes and `historical_claims` / `historical_relationships`) are ready in `supabase/migrations/`.
- **Implication for M16:** All provider-independent search, ranking, filtering, pagination, knowledge graph traversal, and discovery services are implemented against the domain repository and `assertDatabaseReadyForMode()`, failing closed in `production_db` mode when unconfigured.

## 2. Existing Search & Discovery Gaps Found
1. **Substring-only Search (`repository.ts`):** `searchMuseum()` performed naive `.includes(q)` matching without multi-word tokenization, relevance ranking, sorting, or pagination.
2. **Missing Entity Coverage:** `HISTORICAL_CLAIMS` and `SourceCitation` records were not indexed as searchable documents.
3. **No Search API (`/api/search`) or Suggestions:** `/search` was a single-column form with only `type` dropdown; no technology, preservation status, year range, source availability, or sort controls existed.
4. **No Interactive Knowledge Graph Route:** `HISTORICAL_RELATIONSHIPS` existed in `knowledge-graph.ts` and `/archive/[slug]`, but lacked a bounded graph traversal service (`/api/graph`) and dedicated `/explore/graph` explorer.
