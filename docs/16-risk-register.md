# 16 — Risk Register

| ID | Risk | Likelihood | Impact | Mitigation |
| :--- | :--- | :--- | :--- | :--- |
| **R1** | **Wayback CDX API IP Blocking / Rate Limits** | High | High | Never call CDX from client requests; use server-side queue capped at `<= 0.5–1 req/s` with exponential backoff and local DB caching. |
| **R2** | **XSS / Session Hijacking from Archived HTML** | Medium | Critical | Never execute archived/reconstructed HTML on main origin; isolate on separate cross-origin sandbox domain + strict `iframe sandbox` (no `allow-same-origin`) + CSP. |
| **R3** | **3D Bundle Bloating Core Web Vitals (LCP/INP)** | High | High | 2D-first SSR pages; `next/dynamic` with `ssr: false`; `frameloop="demand"`; Meshopt + KTX2 compression; device capability gate. |
| **R4** | **Copyright / DMCA Takedown Requests** | Medium | Medium | Clear fair-use editorial framing, mandatory attribution, external Wayback links instead of full-site mirroring, fast takedown endpoint in `/terms`. |
| **R5** | **AI Hallucinations in Historical Facts** | High | High | Strict epistemic labeling (`AI_RECONSTRUCTION` vs `VERIFIED_FACT`), mandatory human editorial review, and source citation gate before publishing. |
| **R6** | **3D WebGL Context Loss on Mobile/Low-End Devices** | Medium | Medium | Listen for `webglcontextlost`, wrap `<Canvas>` in React ErrorBoundary, and auto-revert to 2D gallery view. |
| **R7** | **Scope Creep Delaying Launch** | High | Medium | Enforce MVP boundary: ship complete 2D Archive + Time Machine before building 3D Lobby or Reconstruction Lab. |
