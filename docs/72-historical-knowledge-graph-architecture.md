# 72 — Historical Knowledge Graph Architecture

**Date:** 2026-12-17  
**Modules:** `src/lib/knowledge-graph/graph-service.ts`, `src/app/api/graph/route.ts`, `src/components/knowledge-graph/KnowledgeGraphExplorer.tsx`, `src/app/explore/graph/page.tsx`.

- Bounded BFS traversal (`depth` clamped `1..2`, `maxNodes` clamped `4..32`) prevents expensive recursive queries.
- Multi-cue dark SVG legend (color + letter badge) + accessible HTML node index + relationship filter + source provenance links on every edge.
