# 63 — Backup & Disaster Recovery Plan

**Date:** 2026-12-17

- **Target RPO / RTO:** RPO ≤ 24 hours (daily automated snapshots; ≤ 5 min if PITR is enabled), RTO ≤ 2 hours.
- **Database Backups:** Managed daily snapshots (Supabase Pro 7-day retention) + pre-migration logical `pg_dump` before any schema change.
- **Object Storage & Git:** All verified historical media manifests (`museum-media-workbench/media-manifest.json` + SHA-256 checksums) are version-controlled in Git; R2 buckets should enable object versioning.
- **Restore Verification:** Untested backups are unverified; run quarterly restore drills into a staging branch and verify `auditMediaHealth()` + `auditKnowledgeQuality()`.
