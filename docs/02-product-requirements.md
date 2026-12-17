# 02 — Product Requirements & Experience Architecture

## 1. Core Experience Pillars

### A. The Museum Entrance (`/`, `/museum`)
- **Purpose**: Provide an immediate, memorable entrance without gating content behind unskippable animations.
- **Key Features**:
  - Editorial hero with instant 2D access + optional "Enter 3D Lobby" toggle.
  - Skippable cinematic intro (respects `prefers-reduced-motion`).
  - Featured Eras, Highlighted Lost Websites, Recently Preserved Artifacts, and Unified Search bar.
- **Critical Rule**: Core Web Vitals (`LCP <= 2.5s`) and full historical navigation must work before any WebGL bundle downloads.

### B. The Internet Time Machine (`/timeline`, `/eras`, `/eras/:slug`)
- **Recommended Historical Periodization** (refined from provisional list):
  1. **Pre-1990 — Pre-Web Networks**: ARPANET, Usenet, BBSs, Gopher, early hypertext concepts.
  2. **1990–1995 — The Early World Wide Web**: Mosaic, CERN, static HTML, first directories.
  3. **1996–2000 — The Commercial & Personal Web Boom**: GeoCities, Tripod, Yahoo!, WebRings, table layouts, animated GIFs.
  4. **2001–2005 — Web 2.0 & Early Social Platforms**: Friendster, Myspace, LiveJournal, phpBB forums, Flash portals (Newgrounds).
  5. **2006–2010 — Social Media Expansion & Real-Time Web**: Early Twitter, Digg, Google Reader, Tumblr, Vine precursors.
  6. **2011–2015 — Mobile-First & App Silos**: Responsive design, Instagram/Vine rise, decline of open RSS/forums.
  7. **2016–2020 — Platform Consolidation & Algorithmic Feeds**: Mega-platforms, ephemeral stories, Flash end-of-life (2020).
  8. **2021–Present — Modern Web & AI Era**: Generative AI interfaces, decentralized experiments, modern web standards.
- **Interactions**: Horizontal/vertical chronological scrubber, milestone cards, technology tags, and cross-links to websites/artifacts.

### C. The Lost Websites Archive (`/archive`, `/archive/:slug`)
- **Categories**: Lost Social Networks, Forgotten Search Engines, Early Entertainment, Abandoned Forums, Old Gaming Platforms, Personal Homepages, Early Blogging, Forgotten Online Services, Discontinued Digital Products.
- **Required Entry Metadata**:
  - Identity, Original URL, Launch Date, Shutdown Date (with date precision/confidence).
  - Visual language & notable features, cultural significance, preservation status (`Archived`, `Partially Archived`, `Screenshot Only`, `Lost / Unverified`).
  - Verified captures, external Wayback links, and strict source citations.

### D. The Forgotten Communities (`/communities`, `/communities/:slug`)
- Preserves cultural context of BBSs, IRC networks, Usenet groups, fan shrines, early gaming clans, and subcultures.
- Focuses on norms, jargon, governance, and community rituals rather than just screenshots.

### E. The Digital Artifacts Gallery (`/artifacts`, `/artifacts/:slug`)
- Granular catalog of screenshots, web buttons/88x31 badges, GIFs, early ads, browser chrome, memes, and UI components.
- Each artifact carries provenance, dimensions/format, date, and parent website/era links.

### F. The Reconstruction Laboratory (`/laboratory`, `/laboratory/:slug`)
- **Scope**: Integrated module in Phase 3 (post-MVP), isolated on a separate sandbox domain for execution.
- **Strict Epistemic Rules**:
  1. Never present an AI reconstruction as an original historical capture.
  2. Persistent visual badge: *"AI-Assisted Reconstruction — Speculative / Recreated from Historical Evidence"*.
  3. Side-by-side comparison mode against original archived screenshots/HTML.
  4. Explicit provenance linking to reference captures and human editorial approval records.

### G. Search and Discovery Engine (`/discover`, `/search`)
- Unified search across Websites, Communities, Artifacts, Eras, Events, Technologies, and Organizations.
- Faceted filtering (era, category, preservation status, media type, decade) and chronological sorting.
- Semantic/vector search planned as a Phase 4 enhancement.

### H. Preservation and Contribution System (`/contribute`)
- Authenticated community submissions (URLs, screenshots, stories, corrections).
- **Mandatory Moderation Gate**: All submissions enter `PENDING_REVIEW` and require editorial verification before publication.
- Includes DMCA / copyright removal and historical correction workflows.
