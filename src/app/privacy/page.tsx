import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-4">
      <h1 className="font-serif-display text-3xl font-semibold text-[#16181A]">Privacy Policy</h1>
      <p className="text-sm text-[#4A4E54] leading-relaxed">
        The Museum of Lost Internet uses zero third-party advertising trackers.
        Only minimal, privacy-preserving performance telemetry (Core Web Vitals)
        is collected when enabled.
      </p>
    </div>
  );
}
