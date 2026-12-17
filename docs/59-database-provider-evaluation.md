# 59 — Database Provider Evaluation

**Date:** 2026-12-17  
*Note: Pricing figures reflect verified 2026 provider documentation (`supabase.com`, `neon.com`); estimates are explicitly marked.*

| Criterion | Option A: Supabase PostgreSQL | Option B: Neon Serverless Postgres | Option C: Railway / Render / RDS | Option D: Self-Hosted PostgreSQL |
|---|---|---|---|---|
| **Free Tier** | $0/mo: 500 MB DB, 50k MAU, 1 GB storage; pauses after 7 days inactivity | $0/mo: 1 GB DB/project, 100 CU-hrs/mo, scale-to-zero, no auto-pause deletion | Limited/trial (Railway $5 credit; Render free DB expires after 30–90d; RDS free tier 12m micro) | Server cost only (~$6–$12/mo VPS estimate) |
| **Paid Entry** | **Pro $25/mo** (8 GB DB, 100k MAU, daily backups, no pause) | **Launch usage-based** (~$0.106/CU-hr + $0.35/GB-mo; no flat minimum) | ~$5–$20/mo managed | ~$10–$40/mo + ops time |
| **Auth Integration** | Built-in Supabase Auth + JWT + RLS | Requires external Auth (Clerk/Auth.js) | Requires external Auth | Requires external Auth |
| **RLS Support** | First-class with `auth.uid()` | Full PostgreSQL RLS (custom JWT claim setup needed) | Full PostgreSQL RLS | Full PostgreSQL RLS |
| **PITR & Backups** | Daily backups on Pro; PITR add-on | Instant branching + history retention | Provider-dependent | Manual `pgBackRest` / WAL archiving |
| **Lock-in & Maintenance** | Low–Medium (standard Postgres; Auth helpers are Supabase-specific) | Very Low (standard Postgres) | Low | Lowest lock-in, **Highest** maintenance burden |

## Recommendation (Pending Owner Approval)
**Primary Recommendation:** **Supabase PostgreSQL (Pro $25/mo for launch; Free tier for staging)** because existing migrations (`001`–`005`) already use Supabase `auth.uid()` RLS policies and `SUPABASE_SERVICE_ROLE_KEY` REST persistence—avoiding building a separate Auth provider from scratch.  
**Runner-Up:** **Neon Postgres** if you prefer scale-to-zero usage pricing paired with Auth.js/Clerk.
