# 56 — Editorial Verification Workflow

**Date:** 2026-12-17

1. **Database Schema (`supabase/migrations/005_historical_claims_and_relationships.sql`):** `historical_claims`, `claim_sources`, `historical_relationships`, and private `editorial_claim_reviews` (audit log with `previous_confidence`, `updated_confidence`, `reason_for_change`, and `internal_research_notes` excluded from public RLS).
2. **Server API (`src/app/api/claims/route.ts`):** `GET` exposes verified claims + `auditKnowledgeQuality()`; `PATCH` fails closed (`401` / `503`) unless `MUSEUM_EDITOR_TOKEN` and Supabase persistence are configured.
