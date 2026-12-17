# 06 — System & Technical Architecture

## 1. Technology Stack Evaluation & Recommendations

### 1.1 Frontend Framework: **Next.js (App Router) + React 19 + TypeScript**
- **Problem Solved**: SEO-critical archival pages, fast initial LCP via Server Components (RSC) and ISR, and unified routing.
- **Alternatives Considered**: Vite + React SPA (poorer out-of-the-box SEO and initial HTML payload without custom SSR); Astro (great for static content, but heavier friction for deeply interactive 3D + authenticated contributor state).
- **Trade-offs**: Requires strict `'use client'` boundaries for Three.js/R3F (`dynamic(..., { ssr: false })`). Confirmed compatible with `@react-three/fiber@9` and `@react-three/drei@9`.

### 1.2 Styling & Motion: **Tailwind CSS + CSS Custom Properties + Motion (Framer Motion)**
- **Recommendation**: Use **Tailwind CSS** with semantic design-token CSS variables for the 2D museum UI, and **Motion** for restrained 2D transitions. **Do not** install GSAP alongside Motion—avoid overlapping animation libraries. 3D animations stay inside R3F's `useFrame`.

### 1.3 3D Engine: **Three.js + React Three Fiber v9 + Drei**
- **Recommendation**: Strictly isolated behind dynamic client-only boundaries with `frameloop="demand"` for static scenes and a mandatory 2D fallback.

### 1.4 Backend & Database: **Next.js Route Handlers / Server Actions + PostgreSQL (Supabase)**
- **Problem Solved**: Relational integrity for complex historical graphs (eras, sites, captures, sources, reviews) plus built-in Auth and Row-Level Security (RLS).
- **Alternatives Considered**: MongoDB (weak referential integrity for provenance graphs); separate Express/NestJS microservice (unnecessary operational overhead for MVP).
- **Architecture Rule**: Keep a clean **modular monolith**—separate `src/lib/domain/` (historical data & provenance logic) from `src/app/` (presentation).

### 1.5 Search: **PostgreSQL FTS (`tsvector` + `pg_trgm`) for MVP -> Meilisearch / Typesense in Phase 2**
- **Why**: Zero extra infrastructure or sync pipelines for MVP; `pg_trgm` handles basic fuzzy matching. When catalog size or concurrent search-as-you-type load grows, introduce **Typesense** (sub-10ms in-memory, ~$6–$30+/mo cloud or self-hosted) or **Meilisearch** (~$20–$23/mo cloud).

### 1.6 Media & 3D Asset Storage: **Cloudflare R2 + Cloudflare Image Transformations**
- **Why**: **$0.00/GB egress** (confirmed), ~$0.015/GB/mo storage, and $0.50 per 1,000 unique image transformations (WebP/AVIF resizing cached at edge). Eliminates AWS S3/CloudFront bandwidth anxiety for a media-heavy museum.

### 1.7 AI Service Layer: **Provider-Agnostic Adapter Interface**
- Wrap LLM/Vision calls behind an internal `AIService` interface (`summarizeArtifact`, `analyzeScreenshot`, `generateReconstructionDraft`) so OpenAI, Anthropic, or Google Gemini models can be swapped without touching domain logic.

### 1.8 Hosting & Infrastructure: **Vercel (App/Edge) + Supabase (Postgres/Auth) + Cloudflare (R2/CDN/Sandbox Domain)**

---

## 2. System Architecture Diagram

```mermaid
flowchart TB
    User[Visitor / Researcher / Contributor] --> CDN[Cloudflare CDN & WAF]
    CDN --> NextApp[Next.js App Router on Vercel]
    CDN --> R2[Cloudflare R2 + Image Transforms]
    CDN --> Sandbox[Isolated Sandbox Domain\nsandbox.museum-content.org]

    subgraph NextApp_Boundary [Modular Monolith - Next.js]
        RSC[Server Components & SSR/ISR]
        API[Route Handlers & Server Actions]
        Auth[Auth & RBAC Middleware]
        Domain[Historical Domain & Provenance Layer]
        R3F[Dynamic Client 3D Module - R3F v9]
    end

    RSC --> Domain
    API --> Auth --> Domain
    Domain --> DB[(PostgreSQL / Supabase)]
    Domain --> Search[(Postgres FTS -> Typesense/Meilisearch)]
    API --> Queue[Background Jobs / Ingestion Worker]
    Queue --> Wayback[Internet Archive CDX & Wayback API]
    Queue --> AI[Provider-Agnostic AI Adapter]
    Queue --> R2
```

---

## 3. Frontend Component Hierarchy

```mermaid
flowchart TD
    RootLayout[RootLayout - Fonts, Theme, SkipLink, ReducedMotion] --> Header[MuseumHeader - 5 Nav Links + Search]
    RootLayout --> Main[Main Content Area]
    RootLayout --> Footer[MuseumFooter - Sources, About, Legal]

    Main --> Page2D[2D Editorial & Archive Pages - RSC]
    Main --> CanvasBoundary[Client 3D Boundary - dynamic ssr:false]

    Page2D --> EraView[EraTimeline & Cards]
    Page2D --> ArchiveGrid[Filterable Archive Grid]
    Page2D --> ExhibitDetail[ExhibitDetail + ProvenanceDrawer]
    Page2D --> LabWrapper[ReconstructionLabWrapper]
    LabWrapper --> SandboxedFrame[Cross-Origin Sandboxed Iframe]

    CanvasBoundary --> WebGLCheck{WebGL & Capability Check}
    WebGLCheck -->|Capable| R3FCanvas[R3F Canvas - demand frameloop]
    WebGLCheck -->|Unsupported/Fallback| Fallback2D[2D Spatial Gallery Fallback]
    R3FCanvas --> SceneManager[SceneManager + ErrorBoundary]
    SceneManager --> ExhibitMeshes[Instanced/LOD GLB Exhibits]
```

---

## 4. Backend Service Architecture Diagram

```mermaid
flowchart LR
    Client[Client Request] --> Gateway[Next.js API / Server Actions]
    Gateway --> RateLimit[Rate Limiter & Zod Validation]
    RateLimit --> Services

    subgraph Services [Domain Services]
        CatalogSvc[Catalog & Provenance Service]
        SearchSvc[Unified Search Service]
        ModerationSvc[Submission & Editorial Review Service]
        ArchiveSvc[Wayback Ingestion Service]
        AISvc[AI Reconstruction Service]
    end

    CatalogSvc --> PG[(PostgreSQL)]
    SearchSvc --> PG
    ModerationSvc --> PG
    ArchiveSvc --> Throttler[Rate-Limited Queue <= 1 req/s] --> CDX[Wayback CDX API]
    ArchiveSvc --> R2[(Cloudflare R2)]
    AISvc --> LLM[External LLM / Vision API]
```
