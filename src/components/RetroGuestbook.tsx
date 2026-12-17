"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, Send } from "lucide-react";
import {
  addPassportMemory,
  loadPassport,
  type PassportMemory,
} from "@/lib/passport/passport";
import { playRetroChime } from "@/lib/audio/retro-sound";

const SEED_ENTRIES: PassportMemory[] = [
  {
    id: "seed-1",
    era: "1996–2000",
    text: "My first website was on GeoCities Athens—still miss the guestbook MIDI music.",
    createdAt: "2026-12-17T00:00:00.000Z",
  },
  {
    id: "seed-2",
    era: "2001–2005",
    text: "Spent hours customizing Myspace CSS and trading MSN Messenger emoticons.",
    createdAt: "2026-12-17T00:00:00.000Z",
  },
];

export function RetroGuestbook() {
  const [memories, setMemories] = useState<PassportMemory[]>(SEED_ENTRIES);
  const [text, setText] = useState("");
  const [era, setEra] = useState("1996–2000");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const passport = loadPassport();
      if (passport.memories.length > 0) {
        setMemories([...passport.memories, ...SEED_ENTRIES]);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const updated = addPassportMemory(text, era);
    setMemories([...updated.memories, ...SEED_ENTRIES]);
    setText("");
    playRetroChime("stamp");
  };

  return (
    <section
      aria-label="Retro Visitor Guestbook"
      className="mt-14 rounded-xl border border-[#DEDAD0] bg-white p-6"
    >
      <div className="flex items-center gap-2 font-mono-archival text-xs uppercase tracking-wider text-[#0F766E] font-semibold">
        <BookOpen className="h-4 w-4" aria-hidden="true" />
        Local-First Archive · Saved in Your Browser
      </div>
      <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
        Sign the Museum Guestbook
      </h2>
      <p className="mt-1 text-sm text-[#4A4E54]">
        Leave a memory of an old website, messenger, or forum. Entries stay
        locally in your Museum Passport.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col sm:flex-row gap-3">
        <label htmlFor="guestbook-era" className="sr-only">
          Internet Era
        </label>
        <select
          id="guestbook-era"
          value={era}
          onChange={(e) => setEra(e.target.value)}
          className="min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-xs font-mono-archival text-[#16181A]"
        >
          <option value="Pre-1990">Pre-1990</option>
          <option value="1990–1995">1990–1995</option>
          <option value="1996–2000">1996–2000</option>
          <option value="2001–2005">2001–2005</option>
          <option value="2006–2010">2006–2010</option>
          <option value="2011–2016">2011–2016</option>
        </select>

        <label htmlFor="guestbook-text" className="sr-only">
          Your internet memory
        </label>
        <input
          id="guestbook-text"
          type="text"
          maxLength={240}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you miss from the old web?"
          className="flex-1 min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3.5 text-sm text-[#16181A]"
        />

        <button
          type="submit"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#16181A] px-5 text-sm font-medium text-white hover:bg-[#2C3035] cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Guestbook
        </button>
      </form>

      <ul className="mt-6 space-y-3">
        {memories.map((entry) => (
          <li
            key={entry.id}
            className="rounded-lg border border-[#F0EDE6] bg-[#F7F5F0] p-4 text-sm"
          >
            <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
              [{entry.era}]
            </span>{" "}
            <span className="text-[#16181A]">{entry.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
