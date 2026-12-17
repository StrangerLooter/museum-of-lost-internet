# 15 — Development Roadmap

## 1. Dependency Roadmap Diagram

```mermaid
flowchart LR
    M0[Phase 0: Planning & Architecture - DONE] --> M1[Phase 1: Core Foundation & 2D MVP]
    M1 --> M2[Phase 2: Search, Communities & Contribution]
    M2 --> M3[Phase 3: 3D Museum Lobby & Reconstruction Lab]
    M3 --> M4[Phase 4: AI Metadata, Semantic Search & Scale]
```

---

## 2. Milestone Breakdown

### Milestone 1 — Essential 2D MVP (Foundation & Core Archive)
- **Objective**: Ship a fast, accessible, historically verified 2D museum with curated exhibits.
- **Features**: Homepage (`/`), Internet Time Machine (`/timeline`, `/eras/:slug`), Lost Websites Archive (`/archive`, `/archive/:slug`), Digital Artifacts (`/artifacts`), About & Sources (`/about`, `/sources`), Postgres FTS (`/search`).
- **Initial Curated Seed Collection (10–15 Flagship Exhibits)**: GeoCities, Myspace, Friendster, AltaVista, Yahoo! Directory, LiveJournal, Newgrounds (early Flash era), Google Reader, Vine, Orkut, BBS / Usenet overview, early 88x31 web badges.
- **Deliverables**: Next.js App Router shell, Postgres schema & seed scripts, R2 media pipeline, CDX ingestion CLI/worker, WCAG 2.2 AA 2D UI.
- **Completion Criteria**: Lighthouse Perf >= 90, axe-core 0 violations, all exhibits have verified `Source` records.

### Milestone 2 — First Public Release (Communities & Contribution Portal)
- **Objective**: Expand cultural depth and enable moderated community growth.
- **Features**: Forgotten Communities (`/communities/:slug`), Guided Discovery (`/discover`), Authenticated Contribution Portal (`/contribute`), Editorial Review Dashboard, DMCA/Correction workflow, Typesense/Meilisearch upgrade if needed.
- **Completion Criteria**: E2E tests for submission -> editorial approval -> publication; malware/MIME upload checks verified.

### Milestone 3 — Advanced Immersive Features (3D Lobby & Reconstruction Lab)
- **Objective**: Add spatial 3D exploration and isolated AI-assisted reconstructions.
- **Features**: Optional R3F v9 3D Museum Lobby (`/museum`) with `frameloop="demand"` and Meshopt/KTX2 pipeline; Reconstruction Laboratory (`/laboratory/:slug`) on isolated cross-origin sandbox domain with side-by-side comparison.
- **Completion Criteria**: 3D chunk lazy-loaded, WebGL context-loss fallback tested, sandbox iframe security audit passed.

### Milestone 4 — AI-Powered & Future Experimental Features
- **Objective**: Enhance discovery and curation efficiency.
- **Features**: Semantic/vector search (`pgvector` or Typesense hybrid), AI-assisted draft summarization for curators, Vintage Computer Lab 3D hardware exhibits, audio preservation room.
