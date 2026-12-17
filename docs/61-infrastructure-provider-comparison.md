# 61 — Infrastructure Provider Comparison

**Date:** 2026-12-17

| Layer | Recommended | Free Tier | Key Advantage | Alternatives |
|---|---|---|---|---|
| **App Hosting** | Vercel | 100 GB bandwidth, 1M edge requests (Hobby, non-commercial) | Native Next.js 16 App Router + Preview Deployments | Cloudflare Pages/Workers, Railway, Fly.io |
| **Object Storage** | Cloudflare R2 | 10 GB-mo, 1M Class A, 10M Class B, **$0 egress** | Zero egress fees for image-heavy museum exhibits | Supabase Storage (5 GB–250 GB egress cap), AWS S3 ($0.09/GB egress) |
| **Auth** | Supabase Auth | 50k MAU (Free), 100k MAU (Pro) | Integrated directly with Postgres `auth.uid()` RLS | Auth.js, Clerk, Lucia |
| **Monitoring** | Vercel Logs + `/api/vitals` + `/api/health` | Included | Privacy-conscious, zero third-party ad trackers | Sentry, Better Stack, Grafana Cloud |
