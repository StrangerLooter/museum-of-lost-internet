import type { Metadata } from "next";
import { CrossingRibbonBanner } from "@/components/CrossingRibbonBanner";

export const metadata: Metadata = {
  title: "About the Museum",
  description: "Mission, preservation philosophy, and architecture of The Museum of Lost Internet.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
        About The Museum of Lost Internet
      </h1>
      <CrossingRibbonBanner />
      <p className="text-base text-[#4A4E54] leading-relaxed">
        &ldquo;Nothing on the internet should be forgotten.&rdquo; The Museum of
        Lost Internet is an independent digital institution dedicated to
        preserving extinct websites, forgotten online communities, and the
        cultural history of the web.
      </p>
      <p className="text-sm text-[#4A4E54] leading-relaxed">
        Unlike raw archival crawlers, this museum pairs verified primary
        provenance with accessible editorial storytelling—ensuring that every
        exhibit remains readable, searchable, and WCAG 2.2 AA compliant across
        all devices.
      </p>
    </div>
  );
}
