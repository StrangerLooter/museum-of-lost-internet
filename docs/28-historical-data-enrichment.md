# 28 — Historical Data Enrichment & Provenance Model

**Date:** 2026-12-17  
**Scope:** Enriching The Museum of Lost Internet's historical chronology, geographic context, entity relationships, and verification metadata without inventing unverified facts.

---

## 1. Current Data Inventory & Gaps

Inspecting [types.ts](file:///C:/Users/ram/.gemini/antigravity/scratch/museum-of-lost-internet/src/lib/domain/types.ts) and [seed.ts](file:///C:/Users/ram/.gemini/antigravity/scratch/museum-of-lost-internet/src/lib/data/seed.ts):
- **Present:** 8 `HistoricalEra` records (1969–present), 14 `LostWebsite` exhibits, `DigitalArtifact` items, `HistoricalEvent` items, `ForgottenCommunity` records, and `ReconstructionEntry` records.
- **Gaps Identified:**
  1. **No Geographic Anchor Model:** Websites, communities, and events lack structured origin coordinates (`lat`, `lng`, `city`, `country`, `precision`) needed for an interactive **Internet History Atlas** and **Memory Trails**.
  2. **Flat Website vs. Capture Relationship:** While `WebsiteCapture[]` exists, authority identifiers (Wikidata QID, Internet Archive collection ID, IETF RFC numbers) are not yet modeled as first-class fields (unlike Open Library's authority-control pattern).
  3. **No Curated Memory Trails:** Visitors can browse eras, search, or explore the 3D Universe, but there is no structured multi-stop guided journey connecting an origin node (e.g., *CERN*) → technology (*HTTP/0.9*) → website (*Yahoo! Directory* / *GeoCities*) → artifact (*88×31 Web Badges*).
  4. **Sparse Pre-1994 & Infrastructure Context:** Early networking milestones (1969 ARPANET IMP, 1971 first email, 1983 TCP/IP flag day, 1989 CERN proposal, 1993 Mosaic) need richer primary-source citations (RFCs, CERN Document Server, Computer History Museum).

---

## 2. Proposed Domain Extensions (`src/lib/domain/types.ts`)

All extensions are **backward-compatible** and optional where historical records lack exact coordinates:

```ts
export interface GeographicOrigin {
  city: string;
  region?: string;
  countryCode: string; // ISO 3166-1 alpha-2
  lat: number;
  lng: number;
  precision: "EXACT_SITE" | "CITY" | "REGION" | "COUNTRY" | "APPROXIMATE";
  notes?: string;
}

export interface AuthorityIdentifiers {
  wikidataId?: string;      // e.g. "Q617242" (GeoCities)
  archiveOrgId?: string;    // e.g. "geocities"
  rfcNumber?: string;       // e.g. "RFC 1945"
}

export interface MemoryTrailStop {
  order: number;
  entityType: "website" | "artifact" | "community" | "event";
  slug: string;
  caption: string;
  year: number;
}

export interface MemoryTrail {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  theme: string;
  estimatedMinutes: number;
  stops: MemoryTrailStop[];
  epistemicType: EpistemicType;
  sources: SourceCitation[];
}
```

---

## 3. Historical Accuracy & Verification Rules

Every newly enriched record or geographic coordinate must satisfy:
1. **Primary / Institutional Provenance:**
   - Networking protocols: IETF RFCs (`rfc-editor.org`), Computer History Museum, MIT/UCLA/RAND archives.
   - Early Web: CERN Document Server (`cds.cern.ch`), W3C Historical Archives, NCSA.
   - Lost Websites & Communities: Internet Archive Wayback Machine (`web.archive.org`), Library of Congress Web Archives, Archive Team, peer-reviewed digital history.
2. **Coordinate Precision Labeling:**
   - Never assign street-level coordinates unless verified (e.g., *UCLA Boelter Hall 3420* or *CERN Building 31*). Otherwise mark `precision: "CITY"` or `"COUNTRY"`.
3. **Epistemic Separation:**
   - Preserve `VERIFIED_FACT`, `HISTORICAL_INTERPRETATION`, `COMMUNITY_SUBMITTED`, `AI_GENERATED_SUMMARY`, `AI_RECONSTRUCTION`, and `DISPUTED`.
   - Never ingest fictionalized timelines (such as the post-2022 narrative in `laurencedeer/the-history-of-the-internet`).

---

## 4. Initial Curated Memory Trails (Proposed Seed)

1. **Birth of Hypertext & The Early Web (1969–1995):** ARPANET UCLA/SRI → CERN Geneva (`info.cern.ch`) → NCSA Mosaic (`Urbana-Champaign`) → Yahoo! Directory (`Stanford`).
2. **The Personal Homepage Era (1995–2001):** GeoCities (`Beverly Hills / Marina del Rey`) → 88×31 Web Badges → 1990s WebRings → Under Construction GIFs.
3. **Before Social Feeds: Forums, BBS & Diaries (1978–2006):** Dial-up BBS & Usenet → LiveJournal (`San Francisco`) → Friendster → Myspace (`Santa Monica`).
