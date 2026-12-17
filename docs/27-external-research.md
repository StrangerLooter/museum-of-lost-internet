# 27 — External Research: Reference Repositories & GitHub `internet-archive` Topic Audit

**Date:** 2026-12-17  
**Baseline Commit:** `5fe5ba1` (+ Master Prompt 05 hardening)  
**Scope:** Research evaluation of 5 specified reference repositories and the first 10 repositories listed on `https://github.com/topics/internet-archive`.

---

## 1. Executive Summary

This document records verified repository metadata, licenses, architectures, and reusable patterns from five reference projects and the top ten repositories on GitHub's `internet-archive` topic.

Key findings:
- **Zero-copy policy:** None of the inspected repositories should be wholesale merged into our Next.js 16 / React 19 / TypeScript codebase.
- **License boundaries:** `internetarchive/openlibrary` (`AGPL-3.0`), `aourednik/historical-basemaps` (`GPL-3.0`), `wabarc/wayback` (`GPL-3.0`), `bibanon/tubeup` (`GPL-3.0`), and `claromes/waybacktweets` (`GPL-3.0`) carry copyleft licenses. `laurencedeer/the-history-of-the-internet`, `StrawberryMaster/wayback-machine-downloader`, and `zach-morris/plugin.program.iagl` lack an explicit permissive license. We extract **architectural patterns only** from these and use **Public Domain (Natural Earth)** or **MIT-compatible** foundations for any new code or base-map geometry.
- **Highest-value integrations:**
  1. **Internet History Atlas & Memory Trails** (inspired by `patched-historical-atlas` [MIT], `the-silk-roads` [MIT], and `historical-basemaps`'s `index.json` progressive-loading pattern, backed by Public Domain Natural Earth geometry for 1969–2026).
  2. **FRBR-Style Work/Edition Separation & Authority Links** (inspired by `openlibrary` catalog architecture).
  3. **Multi-Archive Memento & CDX Ingestion Hardening** (inspired by `oduwsdl/archivenow` [MIT], `akamhy/waybackpy` [MIT], and `wimpysworld/ia-get` [MIT]).

---

## 2. Five Target Reference Repositories

| Repository | Stars | Language | License | Primary Domain | Integration Verdict |
|---|---:|---|---|---|---|
| [`laurencedeer/the-history-of-the-internet`](https://github.com/laurencedeer/the-history-of-the-internet) | 0 | JavaScript | None (`NOASSERTION`) | Chronological internet literature (1962–2026) | **Pattern Reference Only** (do not copy prose or post-2022 fictional narrative) |
| [`internetarchive/openlibrary`](https://github.com/internetarchive/openlibrary) | 7,029 | Python | `AGPL-3.0` | Global bibliographic catalog | **Architecture Reference Only** (FRBR Works/Editions, authority IDs, async search indexing) |
| [`Villy-P/the-silk-roads`](https://github.com/Villy-P/the-silk-roads) | 38 | Vue / TS | `MIT` | Interactive geographic trade-route learning | **Concept & UX Pattern** (node-based geographic journeys → Memory Trails) |
| [`kaorahi/patched-historical-atlas`](https://github.com/kaorahi/patched-historical-atlas) | 14 | JavaScript | `MIT` (patch layer only; upstream `twha5` separate) | Interactive world atlas (4000 BCE–20XX) | **Interaction Pattern** (URL-bookmarkable year/viewport, keyboard/touch scrubbing, period bars) |
| [`aourednik/historical-basemaps`](https://github.com/aourednik/historical-basemaps) | 923 | JavaScript / GIS | `GPL-3.0` | Historical GeoJSON boundaries & `index.json` | **Data-Indexing Pattern Only** (`index.json` manifest + `BORDERPRECISION` confidence metadata; use Natural Earth Public Domain for 1969–2026 maps) |

### Detailed Notes per Reference Repository

#### 2.1 `laurencedeer/the-history-of-the-internet`
- **Inspected files:** `README.md`, `js/data.js` (51 records).
- **Strengths:** Clean record schema (`id`, `code`, `year`, `date`, `era`, `eraLabel`, `title`, `category`, `summary`, `body[]`, `status`, `statusNote`, `provenance`, `sources[]`, `related[]`), accessible drawer modal, keyboard shortcuts (`/`, `J`/`K`/`←`/`→`, `Esc`, `T`), and `prefers-reduced-motion` support.
- **Critical Caveat:** Its narrative intentionally degrades into speculative fiction after 2022 ("The Internet Is Lying to You"). Our museum strictly rejects fictionalized history and extracts only the archival UX patterns (structured provenance fields, drawer navigation, keyboard shortcuts).

#### 2.2 `internetarchive/openlibrary`
- **Architecture:** Python (`web.py` / Infogami + FastAPI migration), PostgreSQL (`ThingDB`), Memcached, and Apache Solr (`solr-updater` daemon).
- **Key Architectural Lesson:** Separates **Works** (abstract intellectual entity, e.g., *GeoCities*) from **Editions** (specific archived snapshots, UI eras, or reconstructions) and **Authors/Organizations** (e.g., *Beverly Hills Internet / Yahoo!*), linked to external authority identifiers (Wikidata, VIAF, Internet Archive identifiers).

#### 2.3 `Villy-P/the-silk-roads`
- **Inspected files:** `README.md`, `package.json`.
- **Key Lesson:** Interactive city-node exploration where users move across geographic hubs to understand cultural exchange. Directly informs **Memory Trails**—curated, multi-stop journeys across websites, communities, and physical computing hubs (e.g., *CERN Geneva → NCSA Urbana-Champaign → Silicon Valley → Tokyo*).

#### 2.4 `kaorahi/patched-historical-atlas`
- **Inspected files:** `README.md`, `LICENSE.txt`, `HELP.md`.
- **Key Lesson:**
  - **Bookmarkable View State:** URL-encoded year + pan/zoom coordinates so any historical snapshot on the map can be shared or bookmarked.
  - **Keyboard & Touch Scrubbing:** `[` / `]` for single-year steps, `←` / `→` for decade steps, `z`/`x` for zoom, `?` for help overlay, and two-finger swipe gestures on touch devices.
  - **Period Bars:** Visual spans showing overlapping lifespans of platforms/entities alongside the map.

#### 2.5 `aourednik/historical-basemaps`
- **Inspected files:** `README.md`, `index.json`, `LICENSE`.
- **Key Lesson:**
  - **Lightweight Manifest (`index.json`):** Stores `{ year, filename, countries[] }` so the browser queries available years/entities without downloading heavy GeoJSON payloads upfront.
  - **Uncertainty Encoding (`BORDERPRECISION`):** Explicit ordinal confidence (`1` approximate, `2` moderately precise, `3` legally defined) aligns with our epistemic rigor (`VERIFIED_FACT`, `HISTORICAL_INTERPRETATION`, `DISPUTED`).
  - **License & Accuracy Warning:** Licensed `GPL-3.0` and explicitly marked work-in-progress. Because our museum covers **1969–2026**, we do **not** need pre-modern empire polygons and should instead use **Public Domain Natural Earth** (`110m`/`50m` simplified TopoJSON/GeoJSON) plus verified geographic coordinates for networking hubs, universities, and platforms.

---

## 3. First 10 Repositories on `https://github.com/topics/internet-archive`

Inspected live via `https://github.com/topics/internet-archive` and GitHub REST API:

| # | Repository | Stars | Lang | License | Purpose | Relevance to Museum |
|---:|---|---:|---|---|---|---|
| 1 | `internetarchive/openlibrary` | 7,029 | Python | `AGPL-3.0` | Open, editable library catalog ("one page per book") | **High (Architecture):** FRBR Works/Editions model & async search indexing |
| 2 | `wabarc/wayback` | 2,264 | Go | `GPL-3.0` | Multi-archive CLI/bot (IA, archive.today, Ghostarchive, IPFS) | **Medium (Pattern):** Multi-archive fallback & asynchronous job queue pattern |
| 3 | `akamhy/waybackpy` | 623 | Python | `MIT` | Wayback Machine CDX & SavePageNow API client | **High (Pattern):** Clean CDX query builder, user-agent & retry/backoff idioms |
| 4 | `StrawberryMaster/wayback-machine-downloader` | 571 | Ruby | `NOASSERTION` | Bulk site mirror from Wayback Machine | **Low / Skip:** Unclear license, Ruby CLI, bulk scraping not aligned with curated provenance |
| 5 | `bibanon/tubeup` | 525 | Python | `GPL-3.0` | `yt-dlp` → Internet Archive video/metadata uploader | **Low (Future):** Reference only if museum later ingests archived Flash/video media |
| 6 | `oduwsdl/archivenow` | 437 | Python | `MIT` | Push web resources into multiple archives (ODU Web Science Lab) | **High (Pattern):** Multi-archive preservation & Memento URI verification workflow |
| 7 | `zach-morris/plugin.program.iagl` | 422 | Python | `NONE` | Kodi Internet Archive Game Launcher | **None:** Media-center plugin, no license |
| 8 | `wimpysworld/ia-get` | 298 | Rust | `MIT` | Resumable, checksum-verified `archive.org` downloader | **High (Pattern):** SHA-256 verification & resumable asset-ingestion scripts for R2 |
| 9 | `claromes/waybacktweets` | 215 | Python | `GPL-3.0` | Retrieve archived tweets via Wayback CDX | **Medium (Pattern):** Useful CDX wildcard query pattern for social-era artifacts |
| 10 | `shokoe/RomGoGetter` | 179 | Python | `MIT` | ROM download manager & curator | **None:** Gaming ROM manager, outside web-history scope |
