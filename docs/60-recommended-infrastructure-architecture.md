# 60 — Recommended Infrastructure Architecture & Approval Gate

**Date:** 2026-12-17  
**Status:** **AWAITING OWNER APPROVAL** (No paid resources provisioned)

## 1. Recommended Production Stack
- **Hosting & Edge SSR:** **Vercel** (Hobby $0 non-commercial / Pro $20/mo commercial)
- **Database & Auth:** **Supabase PostgreSQL** (Free for staging; Pro $25/mo for production)
- **Object Storage & CDN:** **Cloudflare R2** (10 GB/mo free, $0.015/GB-mo thereafter, **$0 egress**)
- **Rate Limiting:** **Upstash Redis** (optional when traffic scales beyond single-instance)
- **Estimated Monthly Cost at Early Stage:** **$0/mo** (staging/hobby) → **~$45/mo** (Vercel Pro + Supabase Pro + R2 free tier)

## 2. Owner Approval Gate
Before provisioning production infrastructure, please confirm:
1. Approve **Supabase** (or select **Neon**) as the primary PostgreSQL provider.
2. Approve **Cloudflare R2** for archival media storage.
3. Approve **Vercel** for Next.js hosting + a separate cookie-free origin for `NEXT_PUBLIC_SANDBOX_ORIGIN`.
