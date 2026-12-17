# 11 — Performance & Optimization Strategy

## 1. Core Web Vitals Targets (75th Percentile CrUX)

- **LCP (Largest Contentful Paint)**: `<= 2.5s`
- **INP (Interaction to Next Paint)**: `<= 200ms`
- **CLS (Cumulative Layout Shift)**: `<= 0.1`

---

## 2. Measurable Performance Budgets

| Asset / Metric | Budget | Enforcement |
| :--- | :--- | :--- |
| **Initial JS Bundle (2D Route)** | `<= 150 KB` gzipped | Next.js Bundle Analyzer in CI |
| **3D Module Chunk (Lazy)** | `<= 250 KB` gzipped (excludes WASM decoders) | Dynamic import, only loaded on 3D opt-in |
| **Hero / Exhibit Image** | `<= 180 KB` (WebP/AVIF via Cloudflare) | Explicit `width`/`height` to prevent CLS |
| **3D Scene Asset Payload** | `<= 3 MB` total per room (desktop), `<= 1.2 MB` (mobile) | `gltf-transform` CI check |

---

## 3. Device-Tiered Delivery Strategy

| Device / Network Tier | Strategy |
| :--- | :--- |
| **Desktop & Modern Laptops** | Full SSR/ISR 2D + optional WebGL2 3D Lobby (`2048px` KTX2 UASTC textures, `dpr={[1, 2]}`). |
| **Mid/Low-End Laptops** | WebGL enabled at `dpr={1}`, shadows disabled or baked, `1024px` textures. |
| **Modern Smartphones** | Touch-optimized 2D gallery default; 3D opt-in uses `1024px` ETC1S textures and simplified LODs. |
| **Low-End Smartphones / Slow 3G** | Detect `navigator.connection.saveData` or low `hardwareConcurrency` (`<= 2`); disable 3D auto-prompts, serve low-res AVIF placeholders, rely on pure 2D HTML/CSS. |

---

## 4. Monitoring

- **Real-User Monitoring (RUM)**: `web-vitals` library reporting LCP, INP, CLS to Vercel Speed Insights / custom telemetry endpoint.
- **Synthetic CI**: Lighthouse CI on PRs against staging URLs with hard fail thresholds on Performance (`>= 90` on 2D routes) and Accessibility (`>= 95`).
