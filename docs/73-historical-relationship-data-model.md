# 73 — Historical Relationship Data Model

**Date:** 2026-12-17

Reuses M14 `HISTORICAL_RELATIONSHIPS` (`src/lib/data/knowledge-graph.ts`), `DIGITAL_ARTIFACTS` (`websiteSlug`), and `HISTORICAL_EVENTS` (`relatedWebsiteSlugs`), backed by `supabase/migrations/005_historical_claims_and_relationships.sql`. Every edge requires `relationshipType`, `evidenceSummary`, and `sourceUrl`.
