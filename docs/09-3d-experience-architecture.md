# 09 — 3D & Immersive Experience Architecture

## 1. Strategic Approach: Progressive Hybrid 2D/3D

**Decision**: Adopt a **2D-First Hybrid Architecture**. Every museum exhibit, timeline, and artifact is 100% accessible in a fast, semantic 2D editorial interface. 3D WebGL scenes act as an **optional spatial layer** for capable devices.

### Environment Justification Matrix

| Proposed Environment | 3D Justified? | Rationale |
| :--- | :--- | :--- |
| **Digital Museum Lobby (`/museum`)** | **Yes (Optional)** | Establishes spatial wonder and physical museum metaphor; must have 2D room-card equivalent. |
| **Vintage Computer Laboratory** | **Yes (Phase 3)** | Tactile CRT monitors, dial-up modems, and 3D hardware artifacts benefit from orbit inspection. |
| **Internet Timeline (`/timeline`)** | **No (Use 2D/2.5D)** | Chronological scanning and reading dense dates are faster, clearer, and more accessible in 2D. |
| **Lost Websites Archive (`/archive`)** | **No (Use 2D)** | High-density search, filtering, and screenshot legibility require crisp 2D grids. |
| **Digital Artifact Gallery** | **Selective** | 2D masonry for screenshots/GIFs; optional 3D viewer only for physical hardware/CRT models. |

---

## 2. 3D Engineering & Optimization Standards (Confirmed)

- **Stack**: `three`, `@types/three`, `@react-three/fiber@9`, `@react-three/drei@9` (React 19 compatible).
- **Asset Pipeline (`gltf-transform`)**:
  1. Resize textures (`<= 2048px` desktop, `<= 1024px` mobile).
  2. Geometry compression: **Meshopt** (`EXT_meshopt_compression`) over Draco for fast ~30KB decoding and animation/instancing support.
  3. Texture compression: **KTX2 / Basis Universal** (`UASTC` for hero base-color maps, `ETC1S` for roughness/normal maps) to minimize GPU VRAM usage.
  4. **Local Decoders**: Host `basis/` and `meshopt` WASM/JS decoders locally in `public/decoders/` to prevent CDN version mismatches.
  5. **HTTP Compression**: Serve `.glb` with Brotli/Gzip enabled.
- **Rendering Discipline**:
  - Use `frameloop="demand"` on `<Canvas>` for static/orbit-only exhibits so GPU usage drops to 0% when idle.
  - Use `InstancedMesh` for repeated architectural geometry (pillars, frames, plinths) to keep draw calls `< 50` per scene.
  - Implement `webglcontextlost` listener to gracefully fall back to the 2D view if the browser reclaims GPU memory.

---

## 3. 3D Rendering Architecture Diagram

```mermaid
flowchart TB
    Page[Next.js Server Component] --> Dynamic[next/dynamic ssr:false]
    Dynamic --> Gate{Device & Preference Gate}
    Gate -->|prefers-reduced-motion OR Low-End OR No WebGL| Fallback2D[2D Editorial Gallery]
    Gate -->|WebGL2 Capable & User Opt-In| CanvasWrapper[R3F Canvas - frameloop='demand']

    CanvasWrapper --> ErrorBoundary[React ErrorBoundary + ContextLossHandler]
    ErrorBoundary --> Loaders[GLTFLoader + Meshopt + Local KTX2Loader]
    Loaders --> R2[Cloudflare R2 GLB/KTX2 Assets]
    ErrorBoundary --> Scene[MuseumLobbyScene / ArtifactStage]
    Scene --> Store[Lightweight Zustand State - Synced with URL]
```
