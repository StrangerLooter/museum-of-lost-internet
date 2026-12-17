# 05 — User Journeys

## 1. Primary Visitor Personas

1. **The Curious Explorer (Casual Visitor)**: Arrives from social media; wants visual nostalgia, quick surprises, and effortless browsing on mobile or desktop.
2. **The Internet Historian / Researcher**: Needs exact dates, primary sources, Wayback Machine capture links, and exportable citations.
3. **The Design / Tech Enthusiast**: Interested in UI evolution, early HTML/CSS quirks, 3D spatial exhibits, and Reconstruction Lab comparisons.
4. **The Community Contributor**: Wants to submit a forgotten forum, personal site, or screenshot with proper attribution.

---

## 2. Core User Journey Diagram

```mermaid
flowchart TD
    A[Visitor Arrives at /] --> B{Choose Entry Mode}
    B -->|Fast 2D Editorial| C[Browse Featured Eras & Sites]
    B -->|3D Lobby Toggle| D[Load WebGL Museum Lobby]
    B -->|Direct Search| E[Unified Search /search]

    C --> F[Internet Time Machine /timeline]
    D --> F
    F --> G[Era Exhibit /eras/:slug]
    G --> H[Lost Website Exhibit /archive/:slug]

    H --> I[Inspect Wayback Captures]
    H --> J[View Related Artifacts /artifacts/:slug]
    H --> K{Reconstruction Available?}
    K -->|Yes| L[Reconstruction Lab /laboratory/:slug]
    L --> M[Compare Original vs AI-Rebuilt in Sandbox]
    K -->|No| N[Submit Historical Info /contribute]

    E --> H
    E --> J
```

---

## 3. Key Journey Requirements

- **Zero Dead Ends**: Every exhibit links to at least 2–3 related entities (Era, Artifacts, Communities, or Technologies).
- **Graceful Degradation**: A visitor who disables WebGL or is on a slow 3G connection completes the exact same historical journey via 2D editorial views.
- **Persistent Provenance**: Clicking any historical claim or artifact reveals its source citation without leaving the page.
