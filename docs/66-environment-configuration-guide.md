# 66 — Environment Configuration Guide

**Date:** 2026-12-17  
Validated via Zod in `src/lib/env.ts`; template in `.env.example`.

| Variable | Scope | Required in `production_db` | Purpose |
|---|---|---|---|
| `MUSEUM_DATA_MODE` | Server | Yes (`production_db`) | Prevents silent seed fallback (`fixture`, `local_db`, `production_db`, `test`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Yes (if Supabase) | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Yes (if Supabase) | Supabase anonymous key (RLS enforced) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-Only** | Yes (if Supabase) | Privileged submission/editorial writes |
| `DATABASE_URL` | **Server-Only** | Yes (if Neon/PG) | Direct PostgreSQL connection string |
| `MUSEUM_EDITOR_TOKEN` | **Server-Only** | Optional | Protects `/api/media` & `/api/claims` `PATCH` |
| `NEXT_PUBLIC_SANDBOX_ORIGIN` | Public | Recommended | Cookie-free origin for Reconstruction Lab |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` | **Server-Only** | When R2 enabled | Cloudflare R2 upload credentials |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | **Server-Only** | Recommended | Distributed API rate limiting |
