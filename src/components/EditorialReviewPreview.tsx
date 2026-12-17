"use client";

import React, { useState } from "react";
import { Check, Clock, Search, X } from "lucide-react";

type SubmissionStatus = "ALL" | "PENDING_REVIEW" | "APPROVED" | "NEEDS_INFO";

interface SampleSubmission {
  id: string;
  title: string;
  url: string;
  type: "NEW_ENTRY" | "CORRECTION" | "ARTIFACT";
  contributor: string;
  submittedAt: string;
  status: Exclude<SubmissionStatus, "ALL">;
  notes: string;
}

const SAMPLE_QUEUE: SampleSubmission[] = [
  {
    id: "SUB-104",
    title: "Angelfire Personal Hosting",
    url: "http://www.angelfire.com",
    type: "NEW_ENTRY",
    contributor: "@archivist_k",
    submittedAt: "2h ago",
    status: "PENDING_REVIEW",
    notes: "Includes 1998 Wayback CDX capture and Lycos acquisition citation.",
  },
  {
    id: "SUB-103",
    title: "Club Penguin (2005–2017)",
    url: "http://www.clubpenguin.com",
    type: "NEW_ENTRY",
    contributor: "@m_lin",
    submittedAt: "5h ago",
    status: "NEEDS_INFO",
    notes: "Needs primary shutdown date citation from Disney Press archive.",
  },
  {
    id: "SUB-102",
    title: "GeoCities MIDI Collection",
    url: "http://www.geocities.com/Area51",
    type: "ARTIFACT",
    contributor: "@retro_dev",
    submittedAt: "1d ago",
    status: "APPROVED",
    notes: "Verified against Internet Archive GeoCities special collection.",
  },
];

export function EditorialReviewPreview() {
  const [tab, setTab] = useState<SubmissionStatus>("ALL");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<SampleSubmission | null>(null);

  const filtered = SAMPLE_QUEUE.filter((item) => {
    if (tab !== "ALL" && item.status !== tab) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.contributor.toLowerCase().includes(q)
    );
  });

  return (
    <div className="rounded-xl border border-[#DEDAD0] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EDE6] pb-4">
        <div>
          <span className="font-mono-archival text-[11px] uppercase tracking-wider text-[#0F766E] font-semibold">
            Phase 2 Curator Queue Preview
          </span>
          <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
            Editorial Moderation Workflow
          </h2>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A4E54]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter submissions..."
            aria-label="Filter editorial submissions"
            className="w-full min-h-[40px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Submission status">
        {(["ALL", "PENDING_REVIEW", "NEEDS_INFO", "APPROVED"] as const).map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={tab === status}
            onClick={() => setTab(status)}
            className={`min-h-[36px] rounded-full px-3.5 text-xs font-mono-archival font-medium transition-colors cursor-pointer ${
              tab === status
                ? "bg-[#16181A] text-white"
                : "bg-[#F7F5F0] text-[#4A4E54] hover:text-[#16181A]"
            }`}
          >
            {status.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#DEDAD0] font-mono-archival text-xs text-[#4A4E54]">
              <th className="py-2.5 pr-4">ID</th>
              <th className="py-2.5 pr-4">Exhibit</th>
              <th className="py-2.5 pr-4">Type</th>
              <th className="py-2.5 pr-4">Status</th>
              <th className="py-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b border-[#F0EDE6] last:border-b-0">
                <td className="py-3 pr-4 font-mono-archival text-xs font-semibold">
                  {item.id}
                </td>
                <td className="py-3 pr-4">
                  <div className="font-medium text-[#16181A]">{item.title}</div>
                  <div className="font-mono-archival text-xs text-[#4A4E54]">
                    {item.contributor} · {item.submittedAt}
                  </div>
                </td>
                <td className="py-3 pr-4 font-mono-archival text-xs text-[#4A4E54]">
                  {item.type}
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-archival text-xs bg-[#F7F5F0] border border-[#DEDAD0]">
                    {item.status === "APPROVED" ? (
                      <Check className="h-3 w-3 text-[#0F766E]" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3 w-3 text-amber-700" aria-hidden="true" />
                    )}
                    {item.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="min-h-[36px] px-3 rounded border border-[#DEDAD0] bg-[#F7F5F0] text-xs font-medium text-[#16181A] hover:border-[#0D9488] cursor-pointer"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-over detail sheet */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Review ${selected.title}`}
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="h-full w-full max-w-md bg-white p-6 shadow-xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#DEDAD0] pb-4">
                <span className="font-mono-archival text-xs font-semibold text-[#0F766E]">
                  {selected.id} · {selected.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close review drawer"
                  className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#16181A]">
                {selected.title}
              </h3>
              <p className="mt-1 font-mono-archival text-xs text-[#4A4E54]">
                {selected.url}
              </p>
              <p className="mt-4 text-sm text-[#4A4E54] leading-relaxed">
                {selected.notes}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="min-h-[44px] w-full rounded-md bg-[#16181A] text-sm font-medium text-white cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
