"use client";

import React, { useEffect, useState } from "react";
import { Award, Volume2 } from "lucide-react";
import { loadPassport, recordExhibitVisit, type MuseumPassport } from "@/lib/passport/passport";
import { playRetroChime } from "@/lib/audio/retro-sound";

export function MuseumPassportBadge() {
  const [passport, setPassport] = useState<MuseumPassport | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setPassport(loadPassport());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleStamp = () => {
    const updated = recordExhibitVisit("museum-lobby");
    setPassport(updated);
    playRetroChime("dialup");
  };

  return (
    <section
      aria-label="Local Museum Passport"
      className="mt-10 rounded-xl border border-[#DEDAD0] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-start gap-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFECE4] border border-[#DEDAD0]">
          <Award className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono-archival text-xs font-semibold text-[#0F766E]">
            Visitor Passport · #{passport?.visitorId ?? "LOCAL"}
          </p>
          <h2 className="font-serif-display text-xl font-semibold text-[#16181A]">
            {passport?.discoveredSlugs.length ?? 0} Stamps Collected ·{" "}
            {passport?.memories.length ?? 0} Guestbook Memories
          </h2>
          <p className="text-xs text-[#4A4E54]">
            Stored locally in your browser—no account required.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleStamp}
        className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-4 text-xs font-mono-archival font-medium text-[#16181A] hover:border-[#0F766E] cursor-pointer"
      >
        <Volume2 className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
        Stamp Passport &amp; Play Dial-Up Chime
      </button>
    </section>
  );
}
