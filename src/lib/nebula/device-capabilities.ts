import type { DeviceQualityTier } from "./types";

export interface DeviceRenderConfig {
  tier: DeviceQualityTier;
  dpr: [number, number];
  ambientNodeCount: number;
  showConnections: boolean;
  allowLabels: boolean;
  rendererInfo?: string;
}

const SOFTWARE_RENDERER_PATTERN = /(swiftshader|llvmpipe|software|mesa offscreen|microsoft basic render)/i;

export function detectDeviceQualityTier(): DeviceQualityTier {
  if (typeof window === "undefined") return "MEDIUM";

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return "LOW";

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };

  if (nav.connection?.saveData || nav.connection?.effectiveType === "2g") {
    return "LOW";
  }

  // Check WebGL availability & actual GPU capability (never rely on CPU cores alone)
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "NO_WEBGL";

    const maxTexSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 0);
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererName = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? "")
      : String(gl.getParameter(gl.RENDERER) ?? "");

    if (SOFTWARE_RENDERER_PATTERN.test(rendererName) || (maxTexSize > 0 && maxTexSize < 2048)) {
      return "LOW";
    }
  } catch {
    return "NO_WEBGL";
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const memoryGb = nav.deviceMemory ?? 4;
  const isMobile = window.innerWidth < 768;

  if (cores <= 2 || memoryGb <= 2) return "LOW";
  if (isMobile || cores <= 4 || memoryGb <= 4) return "MEDIUM";
  return "HIGH";
}

export function downgradeTier(tier: DeviceQualityTier): DeviceQualityTier {
  if (tier === "HIGH") return "MEDIUM";
  if (tier === "MEDIUM") return "LOW";
  return tier;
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
