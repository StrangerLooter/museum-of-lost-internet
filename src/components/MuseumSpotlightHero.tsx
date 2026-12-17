"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Compass, Eye, Globe, Search } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/splite";

export function MuseumSpotlightHero() {
  // Default to 2D archival preview for fast LCP <= 2.5s; 3D loads on explicit opt-in
  const [show3D, setShow3D] = useState(false);

  return (
    <section
      aria-label="The Museum of Lost Internet Entrance"
      className="relative overflow-hidden border-b border-stone-800 bg-[#0E1012] text-[#F5EFE6]"
    >
      <Spotlight
        className="-top-40 left-0 md:left-48 md:-top-24"
        fill="#F5EFE6"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Museum Narrative, Search & CTAs */}
          <div className="lg:col-span-7">
            <p className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF] font-semibold">
              Permanent Digital Collection · 1990–2026
            </p>
            <h1 className="mt-4 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5EFE6]">
              Nothing on the internet should be forgotten.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
              Welcome to{" "}
              <strong className="font-semibold text-white">
                The Museum of Lost Internet
              </strong>
              —an interactive digital institution preserving extinct websites,
              abandoned online communities, early web artifacts, and verified
              archival provenance.
            </p>

            {/* Unified Search Bar */}
            <form
              action="/search"
              method="GET"
              role="search"
              aria-label="Search the museum archive"
              className="mt-7 flex flex-col sm:flex-row gap-3 max-w-xl"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search websites, eras, artifacts, or technologies
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  id="hero-search"
                  name="q"
                  type="search"
                  placeholder="Search GeoCities, Myspace, 88x31 badges, RSS..."
                  className="w-full min-h-[48px] rounded-md border border-stone-700 bg-stone-900/90 pl-10 pr-4 text-sm text-[#F5EFE6] placeholder:text-stone-400 focus:border-[#0D9488]"
                />
              </div>
              <button
                type="submit"
                className="min-h-[48px] px-6 rounded-md bg-[#0F766E] text-sm font-medium text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                Search Archive
              </button>
            </form>

            {/* Primary Entry Points */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/timeline"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#F5EFE6] px-5 py-2.5 text-sm font-medium text-[#16181A] hover:bg-white transition-colors"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                Enter Time Machine
              </Link>
              <Link
                href="/archive"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-stone-700 bg-stone-900/80 px-5 py-2.5 text-sm font-medium text-[#F5EFE6] hover:border-stone-500 transition-colors"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Browse Lost Websites
              </Link>
              <Link
                href="/museum"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-stone-700 bg-transparent px-5 py-2.5 text-sm font-medium text-stone-300 hover:text-white hover:border-stone-500 transition-colors"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                3D Wings
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Spline 3D Exhibit with 2D Toggle */}
          <div className="lg:col-span-5">
            <div className="relative h-[360px] sm:h-[430px] w-full overflow-hidden rounded-xl border border-stone-800 bg-stone-950/90">
              {show3D ? (
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E]">
                    2D Archival Mode
                  </span>
                  <p className="mt-2 font-serif-display text-2xl text-[#F5EFE6]">
                    8 Eras · 8 Flagship Exhibits
                  </p>
                  <p className="mt-2 max-w-xs text-xs text-stone-400 leading-relaxed">
                    3D rendering paused for low-bandwidth or distraction-free
                    reading. All historical records remain 100% accessible.
                  </p>
                  <Link
                    href="/archive/geocities"
                    className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-stone-700 px-4 text-xs font-mono-archival text-[#F5EFE6] hover:border-[#0D9488]"
                  >
                    Inspect GeoCities (1994–2009) →
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShow3D((prev) => !prev)}
                aria-pressed={show3D}
                className="absolute bottom-3 right-3 z-20 inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-stone-700 bg-stone-900/90 px-3 text-xs font-mono-archival text-stone-200 hover:border-[#0D9488] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                {show3D ? "Switch to 2D" : "Enable 3D"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
