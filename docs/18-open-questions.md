# 18 — Open Questions & Decisions Requiring Approval

Before starting **Phase 1 (Core Foundation & 2D MVP)**, please review and confirm the following decisions:

1. **Workspace & Repository Setup**:
   - Confirm setting `C:\Users\ram\.gemini\antigravity\scratch\museum-of-lost-internet` as the active workspace and initializing a Next.js + TypeScript + Tailwind CSS project.
2. **Hosting & Managed Services Budget**:
   - Approve the recommended stack: **Vercel** (app hosting), **Supabase** (PostgreSQL + Auth), and **Cloudflare R2** (media/3D storage), or specify if you prefer self-hosted/Docker alternatives (e.g., Railway/Fly.io/Coolify).
3. **Sandbox Domain for Phase 3 Reconstruction Lab**:
   - Confirm willingness to provision a secondary domain/subdomain (e.g., `sandbox.museum-content.org`) for strict cross-origin isolation when Phase 3 begins.
4. **Initial Launch Collection Scope**:
   - Confirm the proposed 10–15 flagship historical exhibits for MVP seeding (e.g., GeoCities, Myspace, Friendster, AltaVista, Yahoo! Directory, LiveJournal, Newgrounds, Google Reader, Vine, Orkut, BBS/Usenet).
5. **Authentication & Contribution Model**:
   - Should MVP launch as **read-only curated** (admin/editor-only publishing) with public `/contribute` opening in Phase 2, or do you want public contributor accounts in Phase 1?
6. **AI Provider Preference**:
   - When Phase 3/4 AI features are built, do you have a preferred provider (Gemini, OpenAI, Anthropic) for the `AIService` adapter?
