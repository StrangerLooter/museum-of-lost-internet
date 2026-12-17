# 23 — Performance Optimization Report

## 1. Next.js & Bundle Architecture
- Preserved 2D-first homepage (`src/app/page.tsx` + `MuseumSpotlightHero.tsx`), keeping Spline 3D behind explicit user opt-in (`show3D`) and `next/dynamic(..., { ssr: false })`.
- Preserved `next/dynamic(..., { ssr: false })` isolation for `EraArtifactUniverse` via `src/components/ui/3d-orbit-gallery.tsx` so Three.js / R3F is never loaded on 2D routes.
- `Newsreader`, `Inter`, and `JetBrains_Mono` load via `next/font/google` with `display: "swap"` and self-hosted build-time font subsets.

## 2. Image Optimization
- Replaced `images: { unoptimized: true }` in `next.config.ts` with `formats: ["image/avif", "image/webp"]`, responsive `deviceSizes` / `imageSizes`, and explicit `remotePatterns` for `web.archive.org`, `archive.org`, `*.r2.dev`, and `*.r2.cloudflarestorage.com`.
- Updated `src/components/ui/avatar.tsx` to use `next/image` (`<Image>`), eliminating the `@next/next/no-img-element` lint warning.

## 3. Three.js & WebGL Optimization (`UniverseCanvas.tsx` & `device-capabilities.ts`)
- **Shared Geometries & Disposal:** Memoized `THREE.SphereGeometry`, `THREE.OctahedronGeometry`, `THREE.TorusGeometry`, and `THREE.BoxGeometry` instances and disposed them on unmount.
- **Demand Rendering & Visibility:** Kept `<Canvas frameloop="demand">` and added `document.visibilitychange` listener so background tabs perform zero animation work.
- **GPU-Aware Tiering:** Enhanced `detectDeviceQualityTier()` to inspect `WEBGL_debug_renderer_info` / `MAX_TEXTURE_SIZE` (downgrading software renderers like SwiftShader/llvmpipe to `LOW`), `navigator.deviceMemory`, `navigator.connection.saveData`, and `prefers-reduced-motion`.
- **Runtime Frame-Time Feedback:** Added `downgradeTier()` callback triggered if consecutive frame deltas exceed 80ms during interaction.

## 4. Core Web Vitals & Privacy-Preserving Monitoring
- Added `src/app/api/vitals/route.ts` (Zod-validated, 4 KB body cap, rate-limited, zero cookies/PII) and updated `src/components/WebVitalsReporter.tsx` to send `LCP`, `INP`, `CLS`, `FCP`, `TTFB`, `js-error`, and `webgl-failure` beacons in production.
- **Note on Measurements:** Automated Lighthouse CI against a deployed production URL is not run in this local workspace; Web Vitals thresholds (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`) should be verified post-deploy in staging.
