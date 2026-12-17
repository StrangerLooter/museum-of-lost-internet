# 12 — Security & Privacy Architecture

## 1. Threat Model & Untrusted Historical Content

Historical HTML, CSS, and reconstructed JavaScript are **untrusted code**. Executing archived or AI-generated scripts inside the main museum origin (`museumoflostinternet.org`) creates critical XSS, session hijacking, and phishing risks.

### Mandatory Isolation Architecture (Confirmed Best Practice)
1. **Cross-Origin Sandbox Domain**: Serve all Reconstruction Lab previews and archived HTML bundles from a completely separate origin (e.g., `https://sandbox.museum-content.org`) that holds **zero** auth cookies, session tokens, or API access.
2. **Strict `<iframe>` Sandbox**:
   ```html
   <iframe
     src="https://sandbox.museum-content.org/reconstructions/geocities-v1/index.html"
     sandbox="allow-scripts"
     csp="default-src 'self'; connect-src 'none'; form-action 'none';"
     title="AI Reconstruction of GeoCities"
   ></iframe>
   ```
   - **CRITICAL RULE**: Never combine `allow-scripts` with `allow-same-origin`. Doing so allows untrusted scripts to remove the sandbox attribute.
3. **HTTP CSP & Headers**: Enforce strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` on both the main app and sandbox domain.

---

## 2. Application & API Security

- **Input Validation**: All API/Server Action payloads validated with **Zod**; parameterized queries via ORM/Postgres prevent SQL injection.
- **Authentication & RBAC**: Supabase Auth with `HttpOnly`, `Secure`, `SameSite=Lax` cookies. Role checks (`CONTRIBUTOR`, `EDITOR`, `ADMIN`) enforced server-side and via PostgreSQL Row-Level Security (RLS).
- **Rate Limiting**: Edge/Upstash Redis rate limiting on `/api/search`, `/api/contribute`, and auth endpoints.
- **File Uploads**: Contributors upload via **pre-signed R2 URLs** with strict MIME-type allowlists (`image/png`, `image/jpeg`, `image/webp`, `image/gif`), max file size (`10 MB`), and server-side magic-byte verification + malware scanning before moving from quarantine bucket to public R2.
- **Privacy**: Zero invasive third-party ad trackers; privacy-first analytics; clear DMCA / copyright takedown workflow in `/terms`.
