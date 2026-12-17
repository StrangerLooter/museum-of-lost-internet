import Link from "next/link";
import type { Metadata } from "next";
import { Compass, Clock, Globe, Layers, FlaskConical, Users } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { OrbitArtifactGallery } from "@/components/ui/3d-orbit-gallery";
import { MuseumPassportBadge } from "@/components/MuseumPassportBadge";

export const metadata: Metadata = {
  title: "Explore Museum Wings",
  description: "Navigate the wings of The Museum of Lost Internet.",
};

const WINGS = [
  {
    title: "The Internet Time Machine",
    href: "/timeline",
    icon: Clock,
    description: "Travel chronologically across 8 historical periods from Pre-Web networks to the AI era.",
    status: "Open (Phase 1)",
  },
  {
    title: "Lost Websites Archive",
    href: "/archive",
    icon: Globe,
    description: "Search and filter extinct websites with verified Wayback Machine snapshots and provenance.",
    status: "Open (Phase 1)",
  },
  {
    title: "Digital Artifacts Gallery",
    href: "/artifacts",
    icon: Layers,
    description: "Inspect 88×31 web badges, animated GIFs, early UI chrome, and cultural ephemera.",
    status: "Open (Phase 1)",
  },
  {
    title: "Forgotten Communities",
    href: "/communities",
    icon: Users,
    description: "Explore BBSs, Usenet newsgroups, WebRings, and early online subcultures.",
    status: "Open (Phase 1)",
  },
  {
    title: "Reconstruction Laboratory",
    href: "/laboratory",
    icon: FlaskConical,
    description: "Sandboxed AI-assisted historical reconstructions with side-by-side original comparisons.",
    status: "Phase 3 Preview",
  },
  {
    title: "Sources & Methodology",
    href: "/sources",
    icon: Compass,
    description: "Read our archival citation standards, epistemic labeling, and preservation ethics.",
    status: "Open (Phase 1)",
  },
  {
    title: "Swiss Poster Edition",
    href: "/poster",
    icon: Compass,
    description: "Interactive bubble-poster exhibition with live passport card printer and palette switcher.",
    status: "Interactive Wing",
  },
];

export default function MuseumHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="border-b border-[#DEDAD0] pb-8">
        <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
          Interactive 2D &amp; 3D Spatial Directory
        </p>
        <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#16181A]">
          Museum Wings &amp; 3D Lobby
        </h1>
        <p className="mt-3 text-base text-[#4A4E54] max-w-2xl">
          Every wing of the museum is accessible in fast, WCAG 2.2
          AA-compliant 2D navigation below, alongside optional WebGL 3D
          experiences.
        </p>
      </header>

      {/* Spline 3D + Spotlight Museum Entrance */}
      <section
        aria-label="3D Museum Entrance"
        className="mt-8 relative overflow-hidden rounded-xl border border-stone-800 bg-[#0E1012] text-[#F5EFE6] min-h-[420px] grid grid-cols-1 lg:grid-cols-2"
      >
        <Spotlight className="-top-40 left-0 md:left-40 md:-top-20" fill="white" />
        <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-center">
          <span className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E]">
            Interactive 3D Lobby
          </span>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
            Step Inside the Digital Archive
          </h2>
          <p className="mt-3 text-sm text-stone-300 leading-relaxed max-w-md">
            Interact with the spatial exhibit on the right, or enter any
            curated wing below. Reduced-motion users automatically receive a
            2D archival view.
          </p>
        </div>
        <div className="relative min-h-[320px] lg:min-h-[420px]">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </section>

      <MuseumPassportBadge />

      {/* The Internet Memory Universe */}
      <section aria-label="The Internet Memory Universe" className="mt-10">
        <div className="mb-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#16181A]">
            The Internet Memory Universe (3D Era Artifact Nebula 2.0)
          </h2>
          <p className="text-sm text-[#4A4E54]">
            Explore 8 historical eras, floating exhibit frames, relationship
            links, and timeline mode—driven by verified museum records.
          </p>
        </div>
        <OrbitArtifactGallery />
      </section>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WINGS.map((wing) => {
          const Icon = wing.icon;
          return (
            <Link
              key={wing.href}
              href={wing.href}
              className="group rounded-lg border border-[#DEDAD0] bg-white p-6 hover:border-[#0D9488] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <span className="font-mono-archival text-[11px] px-2 py-0.5 rounded bg-[#F7F5F0] border border-[#DEDAD0] text-[#4A4E54]">
                    {wing.status}
                  </span>
                </div>
                <h2 className="mt-4 font-serif-display text-xl font-semibold text-[#16181A] group-hover:text-[#0F766E]">
                  {wing.title}
                </h2>
                <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed">
                  {wing.description}
                </p>
              </div>
              <span className="mt-5 font-mono-archival text-xs font-medium text-[#0F766E]">
                Enter Wing →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
