# The Museum of Lost Internet

> *"Nothing on the internet should be forgotten."*

An interactive digital museum, historical web archive, and progressive 2D/3D exhibition space dedicated to preserving extinct websites, forgotten online communities, early web artifacts, and the cultural history of the networked world.

---

## Key Features

### 1. Curated Historical Archive & Provenance
- **14 Flagship Lost Websites** with verified launch/shutdown dates, precision metadata, visual language notes, and direct **Internet Archive Wayback Machine** capture links:
  - *GeoCities, AltaVista, Yahoo! Directory, Friendster, Myspace (Classic Era), Orkut, LiveJournal, Newgrounds (Flash Portal Era), Google Reader, Vine, MSN Messenger, Bebo, Habbo Hotel, LimeWire*.
- **8 Historical Internet Eras** (*Pre-1990 Pre-Web Networks* through *2021–Present Modern Web & AI Era*) in the **Internet Time Machine** (`/timeline`, `/eras/:slug`).
- **Digital Artifacts Gallery** (`/artifacts`) & **Forgotten Communities** (`/communities`).
- **Epistemic Classification System**: Distinguishes `VERIFIED_FACT`, `HISTORICAL_INTERPRETATION`, `COMMUNITY_SUBMITTED`, `AI_GENERATED_SUMMARY`, and `AI_RECONSTRUCTION`.

### 2. Interactive 3D, Motion & Retro Experiences
- **Dark Gallery Split-Screen Hero** (`/`): Radial `<Spotlight />` + 2D-first archival preview with opt-in **Spline 3D** scene (`next/dynamic` with `ssr: false`).
- **The Internet Memory Universe (Nebula 2.0)** (`/museum`): Data-driven hybrid radial 8-era 3D galaxy (`src/lib/nebula/`, `src/components/nebula/`) with deterministic placement, instanced starfield (`<instancedMesh>` + `frameloop="demand"`), verified relationship lines, Universe/Timeline/Era modes, HTML Exhibit Inspector, and device-tiered 2D fallbacks.
- **Swiss Poster Edition** (`/poster`): Interactive bubble-poster exhibition (`AstroAssociationTemplate`) with popping canvas wordmarks, palette switcher, preservation project dossiers, and live-printing local Visitor Passport.
- **Premium Archival Artifact Assemblage** (`/artifacts/[slug]`): Deep-charcoal editorial layout with two-column monospaced historical intro, overlapping archival dossier slips, framed specimen plate, and JSON record export.
- **Voices of the Lost Web** (`/`), **CardStack** (`/`), **3D Archival Folders** (`/archive`), **Stacked Carousel** (`/artifacts`), **"Do You Remember…?" Cards** (`/discover`), **Retro Guestbook** (`/communities`), and **Sandboxed Reconstruction Lab** (`/laboratory/[slug]`).

### 3. Archival Ingestion & Database Ready
- **Rate-Limited Wayback CDX Client** (`src/lib/archive/cdx-client.ts`): Throttled to `<= 1 req/s` with exponential backoff on `429`/`504` responses per official `wayback-cdx-server` guidelines.
- **PostgreSQL Schema Migration** (`supabase/migrations/001_initial_schema.sql`): Full relational schema for eras, websites, captures, artifacts, communities, events, technologies, sources, and editorial reviews.

### 4. Accessibility (WCAG 2.2 AA) & Performance
- **2D-First Hybrid Architecture**: 100% of museum content is server-rendered in semantic HTML before any WebGL bundle loads.
- **WCAG 2.2 AA Verified**: Tested with `@axe-core/playwright` (`0` critical/serious violations) across desktop and mobile viewports—enforcing `>= 4.5:1` contrast, `>= 24×24px` target sizes, `scroll-margin-top` focus protection, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **3D / WebGL**: Three.js, React Three Fiber v9 (`@react-three/fiber`), Drei (`@react-three/drei`), Spline (`@splinetool/react-spline`)
- **Validation & Data**: Zod, PostgreSQL / Supabase schema
- **Testing & QA**: Vitest, Playwright, `@axe-core/playwright`

---

## Sitemap & Routes

| Route | Description |
| :--- | :--- |
| `/` | Museum Entrance (Dark Spotlight + Spline Hero, Eras, Websites, Artifacts, CardStack, 3D Marquee) |
| `/museum` | Spatial Museum Wings, Spline 3D Lobby, **Internet Memory Universe 2.0**, Local Museum Passport |
| `/poster` | Swiss Bubble Poster Edition with popping wordmarks & live Passport printer |
| `/timeline` | Internet Time Machine with scroll-driven narrative & chronological milestones |
| `/eras` & `/eras/:slug` | Eight historical internet eras |
| `/archive` & `/archive/:slug` | Searchable/filterable Lost Websites Archive & 3D Directory Folders |
| `/artifacts` & `/artifacts/:slug` | Digital Artifacts Gallery & Stacked Spotlight Carousel |
| `/communities` & `/communities/:slug` | Forgotten Communities & Local-First Retro Guestbook |
| `/discover` | Guided Discovery Trails, Random Exhibit & "Do You Remember…?" Cards |
| `/search` | Unified Search across websites, artifacts, eras, communities, and events |
| `/laboratory` | Phase 3 Reconstruction Laboratory ethics & sandbox specification |
| `/contribute` | Contribution Portal & Editorial Moderation Queue preview |
| `/sources`, `/about`, `/privacy`, `/terms` | Citation methodology, institutional info, and takedown policy |

---

## Getting Started

### Prerequisites
- **Node.js** `>= 22.x` (verified on `v24.19.0`)
- **npm** `>= 10.x`

### Local Development
```bash
npm install --legacy-peer-deps
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Testing & Production Build
```bash
# Unit & domain tests (Vitest)
npm test

# E2E & WCAG 2.2 AA accessibility tests (Playwright + axe-core)
npm run test:e2e

# Production build & TypeScript check
npm run build
```

---

## Architecture Documentation

Comprehensive product discovery, technical architecture, database ER diagrams, security isolation rules, repository audit, and 3D Universe architecture are located in [`docs/`](./docs/):
- `01-project-discovery.md` through `18-open-questions.md`
- `19-existing-repository-audit.md`
- `20-implementation-execution-plan.md`
- `21-internet-memory-universe.md`

---

## Credits & Archival Attributions

- **Internet Archive / Wayback Machine** — Primary archival snapshots and CDX Server API specification.
- **Obscure Internet (1994–2016)** (`obscureinternet.com`) — Inspiration for the *"Do You Remember…?"* nostalgia cards, retro guestbook, and Messenger/Playground era exhibits.
- **TheYeldo/museum-of-the-lost-internet** — Inspiration for the local-first Museum Passport and procedural Web Audio retro chimes.
- **21st.dev** — UI component patterns (Spotlight, Spline wrapper, CardStack, 3D Vertical Marquee, 3D Folder).
