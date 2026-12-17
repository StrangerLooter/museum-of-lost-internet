"use client";

import React, { useEffect, useRef, useState } from "react";

interface Bubble {
  x: number;
  y: number;
  r: number;
  c: number;
  ph: number;
  amp: number;
  sp: number;
  popped?: boolean;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBubbles(
  seed: number,
  w: number,
  h: number,
  nColors: number
): Bubble[] {
  const rnd = mulberry32(seed);
  const unit = Math.max(8, Math.min(w, h) * 0.14);
  const n = Math.min(260, Math.max(24, Math.round((w * h) / (unit * unit * 1.4))));
  const out: Bubble[] = [];
  for (let i = 0; i < n; i++) {
    const r = unit * (0.24 + 1.15 * Math.pow(rnd(), 2.2));
    out.push({
      x: rnd() * (w + r) - r / 2,
      y: rnd() * (h + r) - r / 2,
      r,
      c: Math.floor(rnd() * nColors),
      ph: rnd() * Math.PI * 2,
      amp: 1.5 + rnd() * 3.5,
      sp: 0.4 + rnd() * 0.7,
    });
  }
  return out;
}

const ARCHIVAL_COLORS = [
  "#14202A",
  "#0F766E",
  "#2DD4BF",
  "#D97706",
  "#E7E5E4",
];

interface BubblePosterBandProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  seed?: number;
}

export function BubblePosterBand({
  kicker = "Interactive Archival Poster",
  title,
  subtitle,
  seed = 1996,
}: BubblePosterBandProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [poppedCount, setPoppedCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const bubbles = buildBubbles(seed, width, height, ARCHIVAL_COLORS.length);
    let pointerX = -9999;
    let pointerY = -9999;
    let raf = 0;

    const draw = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#0E1012";
      ctx.fillRect(0, 0, width, height);

      for (const b of bubbles) {
        if (b.popped) continue;
        const dx = reduceMotion ? 0 : Math.sin(t * b.sp + b.ph) * b.amp;
        const dy = reduceMotion ? 0 : Math.cos(t * b.sp + b.ph) * b.amp;
        let px = b.x + dx;
        let py = b.y + dy;

        const distX = px - pointerX;
        const distY = py - pointerY;
        const dist = Math.hypot(distX, distY);
        if (!reduceMotion && dist > 0 && dist < 90) {
          const push = ((90 - dist) / 90) * 18;
          px += (distX / dist) * push;
          py += (distY / dist) * push;
        }

        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.fillStyle = ARCHIVAL_COLORS[b.c] ?? "#0F766E";
        ctx.globalAlpha = 0.28;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw(0);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        if (!b.popped && Math.hypot(b.x - cx, b.y - cy) <= b.r + 6) {
          b.popped = true;
          setPoppedCount((c) => c + 1);
          if (reduceMotion) draw(0);
          break;
        }
      }
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [seed]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-stone-800 bg-[#0E1012] p-8 sm:p-12 text-[#F5EFE6]">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full cursor-crosshair"
      />
      <div className="relative z-10 pointer-events-none flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono-archival text-xs uppercase tracking-widest text-[#2DD4BF] font-semibold">
            {kicker}
          </span>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        <div className="font-mono-archival text-xs text-stone-300 bg-black/60 border border-stone-700 rounded-md px-3 py-1.5 self-start sm:self-end">
          Click background nodes to pop · Popped: {poppedCount}
        </div>
      </div>
    </div>
  );
}
