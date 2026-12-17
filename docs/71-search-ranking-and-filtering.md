# 71 — Search Ranking & Filtering

**Date:** 2026-12-17

- **Ranking Signals:** Exact title (`+100`), title phrase (`+55`), domain/alias (`+40`), all query tokens matched (`+25`), per-token match (`+15`), technology match (`+20`). Relevance is strictly separated from epistemic reliability.
- **Supported Filters:** Entity type, Historical Era, Category, Technology, Preservation Status, Source Availability, Year Range (`yearFrom`/`yearTo`).
- **Sorting:** `relevance`, `alpha_asc`, `alpha_desc`, `date_asc`, `date_desc`.
