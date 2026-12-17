"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const CHAPTERS = [
  {
    code: "01 / 1990–1995",
    heading: "The Handmade Hypertext",
    body: "Static HTML files, hand-curated directories, and the Mosaic browser opened the web to anyone with a text editor.",
  },
  {
    code: "02 / 1996–2000",
    heading: "Virtual Neighborhoods",
    body: "GeoCities, WebRings, and 88×31 pixel badges turned personal homepages into a vibrant, decentralized folk art movement.",
  },
  {
    code: "03 / 2001–2010",
    heading: "The Social & RSS Era",
    body: "Customizable Myspace profiles, Orkut communities, and Google Reader defined the golden age of open feeds and self-expression.",
  },
];

export function ScrollEraStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const barScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      ref={containerRef}
      aria-label="Scroll-driven internet evolution summary"
      className="my-10 rounded-xl border border-[#DEDAD0] bg-[#0E1012] p-6 sm:p-8 text-[#F5EFE6]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <span className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF]">
          Scroll-Driven Narrative
        </span>
        <div className="h-1 w-32 overflow-hidden rounded-full bg-stone-800" aria-hidden="true">
          <motion.div
            className="h-full origin-left bg-[#0D9488]"
            style={{ scaleX: reduceMotion ? 1 : barScale }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {CHAPTERS.map((ch, idx) => (
          <motion.div
            key={ch.code}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="rounded-lg border border-stone-800 bg-stone-900/50 p-5"
          >
            <span className="font-mono-archival text-[11px] text-[#0F766E]">
              {ch.code}
            </span>
            <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#F5EFE6]">
              {ch.heading}
            </h3>
            <p className="mt-2 text-xs text-stone-400 leading-relaxed">
              {ch.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
