"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/3d-marquee";

const MEMORIES = [
  {
    name: "GeoCities · Area51",
    era: "1996–2009",
    initials: "GC",
    body: "Spent every Friday night editing my HTML table layout in Notepad and trading 88×31 web badges.",
  },
  {
    name: "Usenet · alt.folklore",
    era: "1980s–1990s",
    initials: "UN",
    body: "Before algorithms, we had killfiles, FAQs, and threaded discussions that lasted for months.",
  },
  {
    name: "Myspace · Top 8",
    era: "2003–2008",
    initials: "MS",
    body: "Learning CSS by breaking my profile background and embedding an auto-playing indie rock track.",
  },
  {
    name: "Google Reader",
    era: "2005–2013",
    initials: "GR",
    body: "Pressing j and k through 200 independent blogs every morning with zero algorithmic noise.",
  },
  {
    name: "Orkut · Communities",
    era: "2004–2014",
    initials: "OK",
    body: "Leaving public Scraps on friends' profiles and debating inside niche topic communities.",
  },
  {
    name: "Vine · 6 Seconds",
    era: "2013–2017",
    initials: "VN",
    body: "Six seconds was all it took to invent an entire comedic language of jump cuts and loops.",
  },
];

function MemoryCard({
  name,
  era,
  initials,
  body,
}: (typeof MEMORIES)[number]) {
  return (
    <Card className="w-60 border-[#DEDAD0] bg-white/95">
      <CardContent className="p-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-8">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-[#16181A]">{name}</span>
            <span className="font-mono-archival text-[11px] text-[#0F766E]">
              {era}
            </span>
          </div>
        </div>
        <blockquote className="mt-2.5 text-xs text-[#4A4E54] leading-relaxed">
          &ldquo;{body}&rdquo;
        </blockquote>
      </CardContent>
    </Card>
  );
}

export function VoicesMarquee() {
  return (
    <div
      className="relative flex h-96 w-full flex-row items-center justify-center overflow-hidden rounded-xl border border-[#DEDAD0] bg-[#EFECE4]/70 [perspective:320px]"
      aria-label="Community memories from lost internet eras"
    >
      <div
        className="flex flex-row items-center gap-4"
        style={{
          transform:
            "translateX(-40px) translateY(0px) translateZ(-80px) rotateX(18deg) rotateY(-8deg) rotateZ(14deg)",
        }}
      >
        <Marquee vertical pauseOnHover repeat={3} className="[--duration:38s]">
          {MEMORIES.map((m) => (
            <MemoryCard key={`c1-${m.name}`} {...m} />
          ))}
        </Marquee>
        <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:42s]">
          {MEMORIES.map((m) => (
            <MemoryCard key={`c2-${m.name}`} {...m} />
          ))}
        </Marquee>
        <Marquee vertical pauseOnHover repeat={3} className="hidden sm:flex [--duration:36s]">
          {MEMORIES.map((m) => (
            <MemoryCard key={`c3-${m.name}`} {...m} />
          ))}
        </Marquee>
      </div>

      {/* Archival fade overlays */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#EFECE4]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#EFECE4]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#EFECE4]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#EFECE4]" />
    </div>
  );
}
