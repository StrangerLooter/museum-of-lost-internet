# 21 — The Internet Memory Universe (3D Era Artifact Nebula 2.0)

## 1. Product Concept
**The Internet Memory Universe** replaces anonymous colored spheres with a data-driven, hybrid radial 3D/2D archive built directly from the museum's verified domain records (`HISTORICAL_ERAS`, `LOST_WEBSITES`, `DIGITAL_ARTIFACTS`, `FORGOTTEN_COMMUNITIES`, and `HISTORICAL_EVENTS`).

## 2. Spatial Layout Algorithm (Hybrid Radial 8-Era Galaxy)
- **8 Era Sectors**: Each of the 8 `HistoricalEra` records is assigned a deterministic sector angle:
  $$\theta_e = \frac{2\pi \cdot (\text{sortOrder} - 1)}{8}$$
- **Radial Chronology**: Inner rings represent earlier eras (`Pre-1990`, `1990–1995`), expanding outward to `2021–Present`, centered around a restrained archival core.
- **Deterministic Exhibit Placement**: Each exhibit's 3D coordinates $(x, y, z)$ are computed deterministically from a hash of its `slug` and `eraSlug` within its sector arc—preventing overlap and guaranteeing identical positions across renders without random jitter.

## 3. Three-Layer Visual & Rendering Architecture
1. **Layer A — Historical Universe**: Deep charcoal archival void (`#0E1012`), subtle radial era sector rings, and `<instancedMesh>` background starfield/distant markers (1 draw call).
2. **Layer B — Historical Exhibits**:
   - **Landmark Exhibits** (Websites): Floating archival frame cards with era-coded borders, title, date range, and HTML/Canvas-accessible selection.
   - **Artifacts & Communities**: Distinct geometric markers (instanced/grouped) with category-specific silhouettes.
   - **Zero Fabricated Screenshots**: Exhibits without external images render authentic archival specimen cards rather than invented photographs.
3. **Layer C — Historical Connections**: Subtle spatial `<Line>` links connecting websites to their eras, artifacts, and historical events (filtered by active selection to avoid visual clutter).

## 4. Interaction, Modes & Accessibility
- **Three Exploration Modes**:
  1. **Universe Mode**: Interactive 3D orbital exploration with smooth camera focus on selected eras or exhibits.
  2. **Timeline Mode**: Chronological HTML/vertical progression of verified `HistoricalEvent` and exhibit markers.
  3. **Era Exploration Mode**: Focused sector view with era summary, hallmark technologies, and filtered exhibit list.
- **Exhibit Information Panel**: Semantic HTML side panel outside `<Canvas>` displaying launch/shutdown dates, precision, preservation status, epistemic badge, primary Wayback capture, sources, and **"Open Full Historical Exhibit"** link to `/archive/[slug]` or `/artifacts/[slug]`.
- **WCAG 2.2 AA & Fallbacks**: Full keyboard navigation, search-as-you-filter highlighting, `prefers-reduced-motion` static mode, `webglcontextlost` recovery, and a complete 2D chronological gallery alternative.

## 5. Performance & Device Tiering
- **Device Tiers (`device-capabilities.ts`)**:
  - `HIGH`: Full DPR `[1, 2]`, 120 instanced ambient nodes, connection lines enabled.
  - `MEDIUM`: DPR `1`, 60 ambient nodes.
  - `LOW` / `NO_WEBGL`: Automatic 2D chronological gallery fallback (zero WebGL overhead).
- **Demand Rendering**: `<Canvas frameloop="demand">` ensures 0% idle GPU usage; frames re-render only on orbit, selection, or camera transition.
