# 08 — Historical Archiving & Digital Preservation Strategy

## 1. Wayback Machine & CDX Server API Research (Confirmed)

Based on the official `internetarchive/wayback-cdx-server` specification and public deployment policies:
- **Endpoint**: `https://web.archive.org/cdx/search/cdx`
- **Key Parameters**: `url`, `matchType` (`exact`, `prefix`, `host`, `domain`), `from` / `to` (`YYYYMMDDhhmmss`), `filter=statuscode:200`, `collapse=timestamp:8` (1 capture/day), `output=json`, `fl=timestamp,original,statuscode,mimetype`, `limit`, and `resumeKey` for pagination.
- **Rate Limits & Operational Risk**:
  - Public API enforces ~**60 requests/minute** (~1 req/sec).
  - Exceeding limits triggers `429 Too Many Requests`; sustained violations result in **1-hour IP firewall blocks** (escalating to 2h, 4h).
  - **Architectural Mandate**: Never query the CDX API synchronously from visitor page loads. All CDX queries must run through a **server-side, rate-limited ingestion queue** (<= 0.5–1 req/sec with exponential backoff) and cache results in `website_captures`.

---

## 2. Preservation & Display Modes Compared

| Approach | Technical Feasibility | Legal / Copyright Risk | Security Risk | Operational Complexity | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. External Link to Wayback** | High (always works) | Minimal (links to Internet Archive) | None | Very Low | **Always include** as primary provenance link |
| **2. Embedding Archived Page (`<iframe>`)** | Low–Medium (broken sub-resources, mixed HTTP/HTTPS, `X-Frame-Options`) | Medium | **High** if unisolated | Medium | **Avoid** for raw external URLs |
| **3. Curated Screenshot Display** | High (fast, responsive, R2 + WebP/AVIF) | Low–Medium (fair use/editorial context + attribution + takedown path) | None | Low | **Primary MVP visual format** |
| **4. Rebuilding from Evidence (AI Lab)** | Medium (requires human review) | Low–Medium (transformative educational reconstruction, clearly labeled) | **High** if executed in main origin | Medium–High | **Phase 3 module** on isolated sandbox domain |
| **5. Hosting Full Preserved Copy** | Low (massive storage, broken dynamic backends, Flash/Java) | **High** (unauthorized redistribution of third-party assets) | High | Very High | **Do not do** without explicit rights holder permission |

---

## 3. Historical Content Ingestion Workflow

```mermaid
flowchart LR
    Curator[Curator / Contributor] --> Submit[Submit URL & Metadata]
    Submit --> Queue[Rate-Limited CDX Worker <= 1 req/s]
    Queue --> CDX[Wayback CDX Server API]
    CDX -->|200 OK| StoreMeta[Save Captures & Timestamps in Postgres]
    CDX -->|429 / 504| Backoff[Exponential Backoff & Retry]
    StoreMeta --> Capture[Generate/Upload Curated Screenshot to R2]
    Capture --> Review[Editorial Verification & Source Check]
    Review -->|Approved| Publish[Publish Exhibit with Provenance]
```
