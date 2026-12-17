# 50 — Historical Content Audit (M14)

**Date:** 2026-12-17  
**Audited Baseline:** `src/lib/data/seed.ts`, `src/lib/data/reconstructions.ts`, `src/lib/data/atlas.ts`

## 1. Recalculated Repository Inventory
- **Historical Eras:** 8 (`pre-1990-networks` through `2021-present-ai-web`)
- **Lost Websites:** 14 (`geocities`, `altavista`, `friendster`, `myspace`, `orkut`, `google-reader`, `vine`, `yahoo-directory`, `livejournal`, `newgrounds`, `msn-messenger`, `bebo`, `habbo-hotel`, `limewire`)
- **Digital Artifacts:** 4 (`88x31-web-buttons`, `under-construction-gif`, `myspace-top-8-grid`, `altavista-babel-fish-ui`)
- **Forgotten Communities:** 2 (`usenet-newsgroups`, `1990s-webrings`)
- **Historical Events:** 6 (`mosaic-browser-release` through `adobe-flash-eol`)
- **Reconstructions:** 2 (`geocities-area51-1998`, `myspace-classic-profile-2005`)

## 2. Audit Findings
1. **Launch/Shutdown Chronology:** Verified `shutdownDate >= launchDate` across all 14 websites (`0` chronology contradictions).
2. **Claim Granularity Gap (Resolved):** Previously epistemic labels existed only at the exhibit level; M14 adds per-claim records (`HISTORICAL_CLAIMS`) with explicit `uncertaintyNote` fields (e.g., Myspace's 2019 audio-loss estimates).
3. **Relationship Graph Gap (Resolved):** Added evidence-backed `HISTORICAL_RELATIONSHIPS` connecting GeoCities, Yahoo!, AltaVista, Friendster, Myspace, Newgrounds, Google Reader, and Internet Archive.
