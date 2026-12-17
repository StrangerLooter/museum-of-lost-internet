import type { DeviceQualityTier } from "./types";

export interface DeviceRenderConfig {
  tier: DeviceQualityTier;
  dpr: [number, number];
  ambientNodeCount: number;
  showConnections: boolean;
  allowLabels: boolean;
}

export function detectDeviceQualityTier(): DeviceQualityTier {
  if (typeof window === "undefined") return "MEDIUM";

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return "LOW";

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };

  if (nav.connection?.saveData) return "LOW";

  // Check WebGL availability
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return "NO_WEBGL";
  } catch {
    return "NO_WEBGL";
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const isMobile = window.innerWidth < 768;

  if (cores <= 2) return "LOW";
  if (isMobile || cores <= 4) return "MEDIUM";
  return "HIGH";
}

export function getRenderConfigForTier(tier: DeviceQualityTier): DeviceRenderConfig {
  switch (tier) {
    case "HIGH":
      return {
        tier,
        dpr: [1, 2],
        ambientNodeCount: 120,
        showConnections: true,
        allowLabels: true,
      };
    case "MEDIUM":
      return {
        tier,
        dpr: [1, 1.5],
        ambientNodeCount: 64,
        showConnections: true,
        allowLabels: true,
      };
    case "LOW":
      return {
        tier,
        dpr: [1, 1],
        ambientNodeCount: 24,
        showConnections: false,
        allowLabels: false,
      };
    case "NO_WEBGL":
      return {
        tier,
        dpr: [1, 1],
        ambientNodeCount: 0,
        showConnections: false,
        allowLabels: false,
      };
  }
}
