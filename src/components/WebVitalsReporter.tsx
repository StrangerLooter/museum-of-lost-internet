"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (process.env.NODE_ENV === "development") {
      // Lightweight dev telemetry for LCP, INP, CLS monitoring
      console.debug(`[WebVitals] ${metric.name}: ${Math.round(metric.value)}`, metric.rating);
    }
  });

  return null;
}
