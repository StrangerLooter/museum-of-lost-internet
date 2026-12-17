# 48 — Media Deployment Guide

**Date:** 2026-12-17

## 1. Required Environment Variables for Cloud Media & Editorial Persistence
- `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only)
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`
- `NEXT_PUBLIC_MEDIA_CDN_URL` (e.g., `https://media.museumoflostinternet.org`)
- `MUSEUM_EDITOR_TOKEN` (for `PATCH /api/media` until full Supabase JWT editor sessions are wired)

## 2. Deployment Steps
1. Apply `supabase/migrations/001` through `004_media_catalog_and_rls.sql`.
2. Configure Cloudflare R2 bucket with `Cache-Control: public, max-age=31536000, immutable` on `/exhibits/*`.
3. Update `next.config.ts` `remotePatterns` if using a custom CDN domain outside `*.r2.dev`.
