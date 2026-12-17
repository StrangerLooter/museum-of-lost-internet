"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FolderOpen } from "lucide-react";

export interface FolderItem {
  title: string;
  subtitle: string;
  count: string;
  href: string;
  sheets: string[];
}

const DEFAULT_FOLDERS: FolderItem[] = [
  {
    title: "GeoCities · Area51",
    subtitle: "Sci-fi, UFOs & paranormal shrines",
    count: "1995–2009",
    href: "/archive/geocities",
    sheets: ["area51/roswell.html", "midi/xfiles.mid", "badges/88x31.gif"],
  },
  {
    title: "GeoCities · SiliconValley",
    subtitle: "Early programming & Linux guides",
    count: "1995–2009",
    href: "/archive/geocities",
    sheets: ["perl-cgi.html", "linux-howto.txt", "guestbook.cgi"],
  },
  {
    title: "Yahoo! Directory",
    subtitle: "14 Human-Curated Categories",
    count: "1994–2014",
    href: "/archive/yahoo-directory",
    sheets: ["Arts/", "Computers/", "Recreation/"],
  },
];

export function ThreeDFolder({
  folders = DEFAULT_FOLDERS,
}: {
  folders?: FolderItem[];
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {folders.map((folder, idx) => {
        const isOpen = hovered === idx;
        return (
          <Link
            key={folder.title}
            href={folder.href}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(idx)}
            onBlur={() => setHovered(null)}
            className="group relative block pt-8 focus:outline-none"
          >
            {/* Back folder tab */}
            <div className="relative h-44 w-full rounded-xl border border-[#C9C2B2] bg-[#E3DEC9] p-4 shadow-sm transition-transform duration-300 [perspective:900px]">
              <div className="absolute -top-3 left-4 h-4 w-24 rounded-t-md border border-b-0 border-[#C9C2B2] bg-[#E3DEC9]" />

              {/* Rising archival sheets */}
              <div className="relative h-full w-full">
                {folder.sheets.map((sheet, sIdx) => (
                  <div
                    key={sheet}
                    className="absolute inset-x-2 rounded-md border border-[#DEDAD0] bg-white px-3 py-1.5 font-mono-archival text-[11px] text-[#4A4E54] shadow-xs transition-all duration-300"
                    style={{
                      top: `${sIdx * 10}px`,
                      transform: isOpen
                        ? `translateY(${-18 - sIdx * 10}px) rotate(${(sIdx - 1) * 2.5}deg)`
                        : `translateY(0px)`,
                      zIndex: 10 + sIdx,
                    }}
                  >
                    {sheet}
                  </div>
                ))}
              </div>

              {/* Front folder flap */}
              <div
                className="absolute inset-x-0 bottom-0 z-20 flex h-28 flex-col justify-between rounded-xl border border-[#C9C2B2] bg-[#F7F5F0] p-4 shadow-md transition-transform duration-300 origin-bottom"
                style={{
                  transform: isOpen ? "rotateX(-18deg)" : "rotateX(0deg)",
                }}
              >
                <div className="flex items-center justify-between">
                  <FolderOpen className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span className="font-mono-archival text-[11px] text-[#4A4E54]">
                    {folder.count}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif-display text-base font-semibold text-[#16181A] group-hover:text-[#0F766E]">
                    {folder.title}
                  </h3>
                  <p className="text-xs text-[#4A4E54] line-clamp-1">
                    {folder.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
