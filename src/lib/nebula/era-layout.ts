import type { HistoricalEra } from "@/lib/domain/types";
import type { UniverseEraNode } from "./types";

const ERA_PALETTE = [
  "#38BDF8", // Pre-1990: Terminal Cyan
  "#2DD4BF", // 1990-1995: Early Web Teal
  "#F59E0B", // 1996-2000: GeoCities Amber
  "#FB7185", // 2001-2005: Social Rose
  "#34D399", // 2006-2010: Real-Time Emerald
  "#A78BFA", // 2011-2015: Mobile Violet
  "#94A3B8", // 2016-2020: Platform Slate
  "#E7E5E4", // 2021-Present: Modern Bone
];

export function hashSlug(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Computes deterministic 3D sector centers for the 8 historical eras
 * arranged in a hybrid radial chronological spiral.
 */
export function buildEraNodes(
  eras: HistoricalEra[],
  exhibitCounts: Record<string, number>
): UniverseEraNode[] {
  const sorted = [...eras].sort((a, b) => a.sortOrder - b.sortOrder);
  const total = Math.max(1, sorted.length);

  return sorted.map((era, idx) => {
    const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
    const radius = 5.2 + idx * 0.85;
    const y = (idx - (total - 1) / 2) * 0.35;
    return {
      era,
      angle,
      radius,
      center: [
        Number((Math.cos(angle) * radius).toFixed(3)),
        Number(y.toFixed(3)),
        Number((Math.sin(angle) * radius).toFixed(3)),
      ],
      color: ERA_PALETTE[idx % ERA_PALETTE.length],
      exhibitCount: exhibitCounts[era.slug] ?? 0,
    };
  });
}

/**
 * Computes a stable, non-overlapping 3D coordinate within an era's sector
 * based on exhibit slug hash and index within that era.
 */
export function computeExhibitPosition(
  slug: string,
  eraNode: UniverseEraNode,
  indexInEra: number,
  totalInEra: number
): [number, number, number] {
  const h = hashSlug(slug);
  const spreadAngle = 0.52;
  const normalizedIdx =
    totalInEra <= 1 ? 0 : (indexInEra / (totalInEra - 1) - 0.5) * 2;
  const angleOffset = normalizedIdx * (spreadAngle / 2);
  const finalAngle = eraNode.angle + angleOffset;

  const radialJitter = ((h % 100) / 100 - 0.5) * 1.4;
  const r = eraNode.radius + radialJitter;
  const yOffset = (((h >> 8) % 100) / 100 - 0.5) * 2.2;

  return [
    Number((Math.cos(finalAngle) * r).toFixed(3)),
    Number((eraNode.center[1] + yOffset).toFixed(3)),
    Number((Math.sin(finalAngle) * r).toFixed(3)),
  ];
}
