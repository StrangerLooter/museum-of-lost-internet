# 46 — Media System Health Report

**Date:** 2026-12-17  
**Auditor:** `auditMediaHealth()` (`src/lib/media/pipeline.ts`)

| Check | Result | Details |
|---|---|---|
| Total Manifest Records | **28** | 17 collected + 11 researched P0/P1 reference/pending entries |
| Verified Public Assets | **16** | All 16 exist on disk under `public/media/exhibits/` |
| Pending / Quarantined Assets | **12** | 1 quarantined (`media-limewire-quarantined`, `GPLv3`) + 11 uncollected references |
| Missing Disk Files | **0** | Verified by `media.test.ts` |
| Duplicate SHA-256 Checksums | **0** | Verified by `media.test.ts` |
| Missing Alt Text or Caption | **0** | All 16 public assets have descriptive `alt` and `caption` |
| Unapproved Public Leaks | **0** | Strict `publicDisplay && verificationStatus === "VERIFIED"` gate |
| Cloudflare R2 Storage | **Unconfigured** | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` unset; local `public/media/exhibits/` active |
