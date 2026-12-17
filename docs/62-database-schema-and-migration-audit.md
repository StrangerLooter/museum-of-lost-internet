# 62 — Database Schema & Migration Audit

**Date:** 2026-12-17  
**Audited Migrations:** `001_initial_schema.sql`, `002_complete_schema_and_rls.sql`, `003_security_hardening_rls.sql`, `004_media_catalog_and_rls.sql`, `005_historical_claims_and_relationships.sql`.

## Audit Summary
1. **`001` & `002`:** Established core catalog tables (`historical_eras`, `websites`, `artifacts`, `communities`, `historical_events`, `submissions`, `contributors`) with GIN full-text search indexes. Gap found: missing RLS on taxonomy/join tables and unrestricted column `UPDATE` on `contributors`.
2. **`003_security_hardening_rls.sql`:** Enabled RLS on all remaining tables and restricted `authenticated` `UPDATE` on `contributors` to `(display_name, bio)` only.
3. **`004_media_catalog_and_rls.sql`:** Added normalized `media_assets`, `media_sources`, `media_attributions`, `media_derivatives`, `exhibit_media` with `public_display = TRUE AND verification_status = 'VERIFIED'` RLS.
4. **`005_historical_claims_and_relationships.sql`:** Added `historical_claims`, `claim_sources`, `historical_relationships`, and private `editorial_claim_reviews` (excluded from public `SELECT`).

All five migrations are forward-only, idempotent where possible (`CREATE TABLE IF NOT EXISTS`), and free of destructive `DROP` statements.
