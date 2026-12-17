"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface StackedSlide {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  href: string;
}

export function CarouselStacked({ slides }: { slides: StackedSlide[] }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);
  const next = () => setActive((a) => (a + 1) % slides.length);

  if (slides.length === 0) return null;
  const current = slides[active];

  return (
    <div className="rounded-xl border border-[#DEDAD0] bg-white p-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#F0EDE6] pb-4">
        <div>
          <span className="font-mono-archival text-xs text-[#0F766E] font-semibold">
            {current.meta}
          </span>
          <h3 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
            {current.title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-[#F7F5F0] hover:border-[#0D9488] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-[#F7F5F0] hover:border-[#0D9488] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#4A4E54] leading-relaxed">
        {current.summary}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <Link
          href={current.href}
          className="text-sm font-medium text-[#0F766E] hover:underline"
        >
          Inspect Artifact →
        </Link>
        <span className="font-mono-archival text-xs text-[#4A4E54]">
          Slide {active + 1} of {slides.length}
        </span>
      </div>
    </div>
  );
}
