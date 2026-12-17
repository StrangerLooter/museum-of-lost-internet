"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

const REMEMBER_PROMPTS = [
  {
    era: "1996–2001",
    prompt: "Signing a stranger's GeoCities Guestbook and seeing a blinking hit counter tick up by 1.",
  },
  {
    era: "2002–2008",
    prompt: "Putting cryptic song lyrics in your MSN Messenger display name hoping a specific person would ask about it.",
  },
  {
    era: "2003–2007",
    prompt: "Spending two hours rearranging your Myspace Top 8—and immediately getting a message when someone dropped to #9.",
  },
  {
    era: "2005–2009",
    prompt: "Drawing pixel-art doodles on a friend's Bebo Whiteboard or sending your single daily 'Luv' heart.",
  },
  {
    era: "2001–2008",
    prompt: "Downloading 'Linkin_Park_Numb.mp3.exe' on LimeWire and praying your family PC survived.",
  },
  {
    era: "2005–2013",
    prompt: "Opening Google Reader every morning to catch up on 50 independent blogs in chronological order.",
  },
];

export function RememberCards() {
  const [acknowledged, setAcknowledged] = useState<Record<number, boolean>>({});

  return (
    <section aria-label="Do You Remember nostalgia cards" className="mt-14 pt-12 border-t border-[#DEDAD0]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
            Inspired by Obscure Internet (1994–2016)
          </p>
          <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
            Do You Remember…?
          </h2>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REMEMBER_PROMPTS.map((item, idx) => {
          const isChecked = Boolean(acknowledged[idx]);
          return (
            <div
              key={item.prompt}
              className="rounded-lg border border-[#DEDAD0] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                  {item.era}
                </span>
                <p className="mt-2 text-sm text-[#16181A] leading-relaxed">
                  {item.prompt}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={isChecked}
                onClick={() =>
                  setAcknowledged((prev) => ({ ...prev, [idx]: !prev[idx] }))
                }
                className={`mt-4 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-mono-archival font-medium transition-colors cursor-pointer ${
                  isChecked
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#DEDAD0] bg-[#F7F5F0] text-[#16181A] hover:border-[#0F766E]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {isChecked ? "Remembered!" : "I Remember This"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
