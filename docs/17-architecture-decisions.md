# 17 — Architecture Decision Records (ADRs)

## ADR-001: Next.js App Router (Modular Monolith) over Vite SPA or Microservices
- **Problem**: Need fast SEO-indexed archival pages, authenticated moderation, and interactive 3D without ops overhead.
- **Alternatives**: Vite + React SPA; Separate NestJS backend + Next.js frontend.
- **Decision**: Next.js App Router modular monolith with strict domain separation (`src/lib/domain/`).
- **Trade-offs**: Requires explicit `'use client'` boundaries for R3F, but eliminates CORS/deployment split and gives instant SSR/ISR for LCP `<= 2.5s`.

## ADR-002: 2D-First Hybrid Architecture over Pure 3D Museum
- **Problem**: Pure 3D sites fail WCAG 2.2 AA, hurt mobile LCP/INP, and make dense historical text hard to read.
- **Decision**: 100% of museum content lives in accessible 2D semantic HTML; 3D WebGL (`@react-three/fiber@9`) is an optional progressive enhancement on `/museum` and hardware exhibits.

## ADR-003: PostgreSQL (Supabase) + Postgres FTS for MVP
- **Problem**: Need relational integrity for provenance graphs (`Website` <-> `Source` <-> `Era`) and search without dual-write sync bugs.
- **Decision**: PostgreSQL with `tsvector` + `pg_trgm` for MVP; add Typesense or Meilisearch in Phase 2/3 when catalog & concurrency justify it.

## ADR-004: Cloudflare R2 + Image Transformations over AWS S3 + CloudFront
- **Problem**: Media-heavy museum (screenshots, GIFs, GLBs, KTX2) risks high egress bills.
- **Decision**: Cloudflare R2 ($0 egress) + Cloudflare Image Transformations ($0.50/1k unique transforms).

## ADR-005: Cross-Origin Sandbox Domain for Reconstruction Lab
- **Problem**: Reconstructed/archived HTML/JS is untrusted and could steal cookies or spoof UI if run on the main domain.
- **Decision**: Serve all reconstructions from a dedicated cookieless sandbox domain inside `<iframe sandbox="allow-scripts">` (never `allow-same-origin`).

## ADR-006: Meshopt + KTX2 (Basis Universal) over Uncompressed GLB / Draco-only
- **Problem**: Large 3D assets stall downloads and crash mobile GPU memory.
- **Decision**: `gltf-transform` pipeline using Meshopt (~30KB fast decoder, supports instancing/animation) + KTX2 (UASTC/ETC1S) with locally hosted decoders.

## ADR-007: Provider-Agnostic AI Adapter Layer
- **Problem**: AI models evolve rapidly; vendor lock-in creates migration risk.
- **Decision**: Abstract all AI calls behind an internal `AIService` interface with human-in-the-loop approval before any output is published.
