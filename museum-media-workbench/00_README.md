# Museum Media Workbench (`museum-media-workbench/`)

Staging and research directory for **The Museum of Lost Internet** (M13-A / M13).

## Directory Structure
- `00_README.md` — Workbench guide and collection rules.
- `01_website_captures/<slug>/` — Staged homepage, interface, and feature captures per website slug.
- `02_digital_artifacts/` — Original 88×31 badges, GIFs, and UI fragments.
- `03_communities/` — Usenet, BBS, and WebRing documentation.
- `04_historical_eras/` — Era-level technology and cultural photography.
- `05_historical_events/` — Primary documents and milestone captures.
- `06_hardware_and_computing/` — Museum-photographed servers, routers, and terminals.
- `07_video_and_audio/` — Institutional video/audio recordings with captions.
- `08_museum_visuals/` — Curated editorial exhibition plates.
- `09_reconstruction_references/` — Source captures used for `/laboratory/[slug]`.
- `10_rights_and_attribution/` — License records and permission correspondence.
- `11_unprocessed/` — Newly discovered unverified files.
- `12_research_reports/` — CDX verification logs (`cdx-verification.json`).
- `media-manifest.csv` & `media-manifest.json` — Unified machine-readable collection manifest.

## Rules
1. Never place unverified or copyrighted assets in `public/media/`.
2. Never mark an asset `Collected` unless the file exists locally with a verified SHA-256 checksum.
3. Preserve original aspect ratios and distinguish original captures from modern reconstructions.
