"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";

export interface TelemetryPayload {
  kind: "web-vital" | "js-error" | "api-failure" | "webgl-failure";
  name: string;
  value?: number;
  rating?: "good" | "needs-improvement" | "poor";
  path?: string;
}

export function reportMuseumTelemetry(payload: TelemetryPayload) {
  if (process.env.NODE_ENV === "development") {
    console.debug(`[Telemetry:${payload.kind}]`, payload.name, payload.value ?? "", payload.rating ?? "");
    return;
  }

  const endpoint = process.env.NEXT_PUBLIC_VITALS_ENDPOINT || "/api/vitals";
  const body = JSON.stringify({
    ...payload,
    path: typeof window !== "undefined" ? window.location.pathname.slice(0, 120) : undefined,
  });

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon(endpoint, blob);
    }
  } catch {
    // Non-blocking telemetry
  }
}

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    const rating =
      metric.rating === "good" ||
      metric.rating === "needs-improvement" ||
      metric.rating === "poor"
        ? metric.rating
        : undefined;

    reportMuseumTelemetry({
      kind: "web-vital",
      name: metric.name,
      value: Math.round(metric.value * 100) / 100,
      rating,
    });
  });

  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      reportMuseumTelemetry({
        kind: "js-error",
        name: (event.message || "UnhandledError").slice(0, 64),
      });
    };
    const onRejection = () => {
      reportMuseumTelemetry({
        kind: "js-error",
        name: "UnhandledPromiseRejection",
      });
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
