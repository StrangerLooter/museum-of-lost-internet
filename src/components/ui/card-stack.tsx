"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface CardStackItem {
  id: string | number;
  title: string;
  description: string;
  eraLabel: string;
  href: string;
  badge?: string;
}

interface CardStackProps {
  items: CardStackItem[];
  initialIndex?: number;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
}

export function CardStack({
  items,
  initialIndex = 0,
  autoAdvance = false,
  intervalMs = 3500,
  pauseOnHover = true,
  showDots = true,
}: CardStackProps) {
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!autoAdvance || paused || reduceMotion || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [autoAdvance, paused, reduceMotion, intervalMs, items.length]);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div
      className="w-full"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      <div className="relative h-64 sm:h-72 w-full">
        {items.map((item, i) => {
          const offset = (i - index + items.length) % items.length;
          const isFront = offset === 0;
          const visible = offset <= 3;

          if (!visible) return null;

          return (
            <motion.div
              key={item.id}
              className="absolute inset-0 rounded-xl border border-[#DEDAD0] bg-white p-6 shadow-md flex flex-col justify-between"
              style={{
                zIndex: items.length - offset,
                pointerEvents: isFront ? "auto" : "none",
              }}
              initial={false}
              animate={{
                scale: 1 - offset * 0.04,
                y: offset * 14,
                opacity: 1 - offset * 0.22,
              }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                    {item.eraLabel}
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded bg-[#F7F5F0] border border-[#DEDAD0] font-mono-archival text-[11px] text-[#4A4E54]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#16181A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A4E54] leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0EDE6] flex items-center justify-between">
                <Link
                  href={item.href}
                  className="text-sm font-medium text-[#0F766E] hover:underline min-h-[36px] inline-flex items-center"
                >
                  Open Exhibit →
                </Link>
                <span className="font-mono-archival text-xs text-[#4A4E54]">
                  {i + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* WCAG 2.2 AA 2.5.7 Single-pointer controls */}
      <div className="mt-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous exhibit card"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next exhibit card"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-[#DEDAD0] bg-white text-[#16181A] hover:border-[#0D9488] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {showDots && (
          <div className="flex items-center gap-1" role="tablist" aria-label="Select card">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${item.title}`}
                onClick={() => setIndex(i)}
                className="min-h-[28px] min-w-[28px] inline-flex items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-[#0F766E]" : "w-2.5 bg-[#C9C2B2] hover:bg-[#4A4E54]"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
