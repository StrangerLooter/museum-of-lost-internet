# 10 — UI/UX Design Direction

## 1. Visual Direction Evaluation

| Direction | Pros | Cons | Verdict |
| :--- | :--- | :--- | :--- |
| A. Dark Digital Archaeology | Atmospheric, high contrast for CRT/screenshots | Can feel overly sci-fi/cyberpunk if overdone | Partial influence |
| B. Vintage Computing Meets Futuristic Museum | Bridges 1990s hardware warmth with modern curation | Risk of kitsch if retro tropes dominate | **Core Synthesis (with C)** |
| C. Minimal Editorial Museum | Timeless, readable, institutional credibility | Can feel sterile without era flavor | **Core Synthesis (with B)** |
| D. Interactive Cyber Archive | High energy | Hurts readability, accessibility, and INP | Reject |

### Chosen Direction: **"Archival Minimalism Meets Digital Archaeology"**
An institutional, museum-grade editorial layout (crisp typography, generous whitespace, strict grid) paired with subtle, purposeful archival textures (monospaced timestamps, CRT-frame artifact borders, dark-mode gallery rooms). **Zero** generic SaaS gradients, gratuitous glassmorphism, or decorative neon glows.

---

## 2. Design System Foundations

- **Typography**:
  - **Display / Editorial Headings**: High-character serif or neo-grotesque (e.g., *Newsreader* or *Instrument Serif*) for museum authority.
  - **Body / UI**: Clean, highly legible sans-serif (*Inter* or *Plus Jakarta Sans*) loaded via `next/font`.
  - **Archival Metadata / Timestamps / URLs**: Monospace (*JetBrains Mono* or *IBM Plex Mono*) for Wayback timestamps (`1999-04-28`) and URLs.
- **Color System**:
  - **Gallery Canvas**: Warm archival off-white (`#F7F5F0`) for reading mode; Deep obsidian (`#0E1012`) for 3D/Artifact inspection rooms.
  - **Ink**: High-contrast charcoal (`#16181A`) / warm bone (`#EDEAE2`), strictly `>= 4.5:1` contrast (WCAG 2.2 AA).
  - **Semantic Accents**: Phosphor Amber (`#D97706`) for *AI Reconstruction* warnings; Archival Teal (`#0D9488`) for *Verified Capture* badges.
- **Motion Language**:
  - Crisp, restrained transitions (`150ms–250ms`, `cubic-bezier(0.2, 0, 0, 1)`).
  - All decorative motion disabled when `prefers-reduced-motion: reduce` is active.
