# 04 — Information Architecture & Complete Sitemap

## 1. Navigation Hierarchy (Anti-Overwhelm Design)

To prevent cognitive overload, top-level navigation is capped at **5 primary destinations + Search + Contribute**:
1. **Explore** (`/museum` — Entrance & 3D/2D Hallways)
2. **Time Machine** (`/timeline` & `/eras`)
3. **Archive** (`/archive` — Lost Websites & `/communities`)
4. **Artifacts** (`/artifacts` — Visual & Cultural Gallery)
5. **Lab** (`/laboratory` — AI Reconstructions)
- Utility Actions: **Search** (`/search`), **Contribute** (`/contribute`), **About & Sources** (`/about`, `/sources` in footer).

---

## 2. Complete Sitemap & Route Specifications

| Route | Purpose | Main Content & Interactions | Required Data | SEO & Mobile Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Homepage & Museum Entrance | Editorial intro, skippable 3D lobby preview, featured eras, recent artifacts, search bar | Featured Eras, Websites, Artifacts | SSR/ISR; `<h1>` semantic hero; 2D-first on mobile |
| `/museum` | Interactive Museum Hub | Spatial room selector (2D card map or 3D WebGL lobby) | Exhibit rooms, active collections | `noindex` optional for 3D canvas state; touch-friendly room cards on mobile |
| `/eras` | Internet Eras Overview | Chronological overview of 8 internet eras | `HistoricalEra` list + counts | SSR; rich schema.org `CollectionPage`; vertical stack on mobile |
| `/eras/:slug` | Individual Era Exhibit | Era narrative, tech milestones, websites & artifacts from era | `HistoricalEra`, linked `Website`, `HistoricalEvent`, `Artifact` | Dynamic OG tags; sticky era sub-nav on desktop, collapsible on mobile |
| `/timeline` | Internet Time Machine | Interactive chronological scrubber, event filtering | `HistoricalEvent`, `Website` launch/shutdown dates | Keyboard-navigable timeline; vertical scroll timeline on mobile |
| `/archive` | Lost Websites Directory | Searchable, filterable grid of defunct websites | `Website` summaries, `Category`, `Tag` | Faceted URL query params (`?era=&category=`); bottom-sheet filters on mobile |
| `/archive/:slug` | Website Exhibit Page | History, cultural impact, captures, Wayback links, sources | Full `Website`, `WebsiteCapture`, `Source`, `Reconstruction` | `Article` / `CreativeWork` JSON-LD; swipeable screenshot gallery |
| `/communities` | Forgotten Communities | Directory of BBSs, IRC, forums, subcultures | `Community` list, `Category` | SSR; filter chips |
| `/communities/:slug` | Community Deep-Dive | Cultural norms, lexicon, history, linked artifacts | Full `Community`, `Artifact`, `Source` | SSR; structured metadata |
| `/artifacts` | Digital Artifacts Gallery | Masonry/grid of badges, GIFs, UIs, screenshots, memes | `Artifact` list, media URLs | Lazy-loaded responsive `<picture>`; 2-column grid on mobile |
| `/artifacts/:slug` | Artifact Inspection | High-res viewer, metadata, provenance, context | Full `Artifact`, `Source`, `Website` | `ImageObject` JSON-LD; pinch-to-zoom on mobile |
| `/discover` | Guided Discovery | Curated themes, "Random Lost Site", serendipity trails | Curated collections, graph relations | SSR/Dynamic; swipeable cards on mobile |
| `/search` | Unified Search Results | Instant full-text + faceted results across all entities | Search index results | `noindex` on search result pages; sticky search input on mobile |
| `/laboratory` | Reconstruction Lab Hub | Explanation of methodology, ethics, featured reconstructions | `Reconstruction` list + disclaimer | SSR; clear "Experimental" framing |
| `/laboratory/:slug` | Reconstruction Viewer | Sandboxed iframe preview + side-by-side original comparison | `Reconstruction`, `WebsiteCapture`, `Source` | `noindex` on sandbox frame; stacked original-vs-rebuilt tabs on mobile |
| `/about` | About the Museum | Mission, team/curators, preservation ethos | Static / CMS content | SSR; standard editorial layout |
| `/sources` | Sources & Methodology | Citation standards, Wayback usage, epistemic labels | Editorial policy + `Source` index | SSR; anchor-linked sections |
| `/contribute` | Contribution Portal | Authenticated form to submit sites, artifacts, corrections | Auth session, `Submission` schema | Protected / rate-limited; step-by-step mobile form |
| `/privacy` | Privacy Policy | Data handling, minimal telemetry, cookies | Legal text | SSR |
| `/terms` | Terms of Service | Usage terms, archival fair use, takedown process | Legal text | SSR |
