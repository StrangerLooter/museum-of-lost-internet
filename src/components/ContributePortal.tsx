"use client";

import React, { useEffect, useState } from "react";
import { Check, Clock, PlusCircle, Search, X, XCircle } from "lucide-react";
import { SubmissionInputSchema } from "@/lib/domain/schemas";

type SubmissionStatus = "ALL" | "PENDING_REVIEW" | "APPROVED" | "NEEDS_INFO" | "REJECTED";
type SubmissionType = "NEW_ENTRY" | "CORRECTION" | "ARTIFACT" | "TAKEDOWN_REQUEST";

interface QueueItem {
  id: string;
  title: string;
  url: string;
  type: SubmissionType;
  eraSlug: string;
  sourceUrl: string;
  contributor: string;
  submittedAt: string;
  status: Exclude<SubmissionStatus, "ALL">;
  notes: string;
  reviewNotes?: string;
}

const STORAGE_KEY = "museum-lost-internet:submissions:v1";

const INITIAL_QUEUE: QueueItem[] = [
  {
    id: "SUB-104",
    title: "Angelfire Personal Hosting",
    url: "http://www.angelfire.com",
    type: "NEW_ENTRY",
    eraSlug: "1996-2000-commercial-boom",
    sourceUrl: "https://web.archive.org/web/*/http://www.angelfire.com/",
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
    eraSlug: "2006-2010-social-expansion",
    sourceUrl: "https://web.archive.org/web/*/http://www.clubpenguin.com/",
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
    eraSlug: "1996-2000-commercial-boom",
    sourceUrl: "https://archive.org/web/geocities.php",
    contributor: "@retro_dev",
    submittedAt: "1d ago",
    status: "APPROVED",
    notes: "Verified against Internet Archive GeoCities special collection.",
  },
];

export function ContributePortal() {
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [tab, setTab] = useState<SubmissionStatus>("ALL");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<QueueItem | null>(null);
  const [reviewNote, setReviewNote] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [type, setType] = useState<SubmissionType>("NEW_ENTRY");
  const [eraSlug, setEraSlug] = useState("1996-2000-commercial-boom");
  const [sourceUrl, setSourceUrl] = useState("");
  const [contributorName, setContributorName] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as QueueItem[];
          if (Array.isArray(parsed) && parsed.length > 0) setQueue(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const persistQueue = (next: QueueItem[]) => {
    setQueue(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const parsed = SubmissionInputSchema.safeParse({
      title,
      url,
      type,
      eraSlug,
      sourceUrl,
      notes,
      contributorName,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Please check your submission fields.");
      return;
    }

    let serverId = `DEMO-${105 + queue.length}`;
    let persisted = false;
    let modeLabel = "Local Demonstration Mode";

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, websiteHp: "" }),
      });
      const json = (await res.json()) as {
        id?: string;
        persisted?: boolean;
        mode?: string;
        error?: string;
      };

      if (!res.ok) {
        setFormError(json.error ?? `Submission rejected (HTTP ${res.status}).`);
        return;
      }

      if (json.id) serverId = json.id;
      persisted = Boolean(json.persisted);
      modeLabel = persisted
        ? "Persisted to Moderation Database"
        : "Demonstration Mode (Browser-Local Only)";
    } catch {
      setFormError("Network error while contacting the submission API.");
      return;
    }

    const newItem: QueueItem = {
      id: serverId,
      title: parsed.data.title,
      url: parsed.data.url,
      type: parsed.data.type,
      eraSlug: parsed.data.eraSlug,
      sourceUrl: parsed.data.sourceUrl,
      contributor: parsed.data.contributorName,
      submittedAt: "just now",
      status: "PENDING_REVIEW",
      notes: parsed.data.notes,
    };

    persistQueue([newItem, ...queue]);
    setTitle("");
    setUrl("");
    setSourceUrl("");
    setNotes("");
    setFormSuccess(
      `Submitted ${newItem.id} to PENDING_REVIEW (${modeLabel}).`
    );
  };

  const handleDecision = (id: string, status: Exclude<SubmissionStatus, "ALL">) => {
    const next = queue.map((item) =>
      item.id === id ? { ...item, status, reviewNotes: reviewNote || item.reviewNotes } : item
    );
    persistQueue(next);
    setReviewNote("");
    setSelected(null);
  };

  const filtered = queue.filter((item) => {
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
    <div className="space-y-10">
      {/* Submission Form */}
      <section aria-label="Submit an Exhibit or Correction" className="rounded-xl border border-[#DEDAD0] bg-white p-6">
        <div className="flex items-center gap-2 font-mono-archival text-xs uppercase tracking-wider text-[#0F766E] font-semibold">
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Mandatory Moderation Gate · Enters PENDING_REVIEW
        </div>
        <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
          Submit Historical Record
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sub-title" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Website or Artifact Title *
            </label>
            <input
              id="sub-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Tripod Web Hosting"
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="sub-url" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Original URL *
            </label>
            <input
              id="sub-url"
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="http://www.tripod.lycos.com"
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="sub-type" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Submission Type
            </label>
            <select
              id="sub-type"
              value={type}
              onChange={(e) => setType(e.target.value as SubmissionType)}
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            >
              <option value="NEW_ENTRY">New Website Entry</option>
              <option value="CORRECTION">Historical Correction</option>
              <option value="ARTIFACT">Digital Artifact</option>
              <option value="TAKEDOWN_REQUEST">Copyright / Takedown Request</option>
            </select>
          </div>

          <div>
            <label htmlFor="sub-era" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Primary Era
            </label>
            <select
              id="sub-era"
              value={eraSlug}
              onChange={(e) => setEraSlug(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            >
              <option value="pre-1990-networks">Pre-1990: Pre-Web Networks</option>
              <option value="1990-1995-early-web">1990–1995: Early Web</option>
              <option value="1996-2000-commercial-boom">1996–2000: Commercial Boom</option>
              <option value="2001-2005-web2-communities">2001–2005: Web 2.0</option>
              <option value="2006-2010-social-expansion">2006–2010: Social Expansion</option>
              <option value="2011-2015-mobile-first">2011–2015: Mobile-First</option>
            </select>
          </div>

          <div>
            <label htmlFor="sub-source" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Wayback / Primary Source URL *
            </label>
            <input
              id="sub-source"
              type="url"
              required
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://web.archive.org/web/..."
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="sub-contributor" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Your Attribution Name *
            </label>
            <input
              id="sub-contributor"
              type="text"
              required
              value={contributorName}
              onChange={(e) => setContributorName(e.target.value)}
              placeholder="@handle or Full Name"
              className="w-full min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sub-notes" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
              Historical Context &amp; Provenance Notes *
            </label>
            <textarea
              id="sub-notes"
              rows={3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe what made this site historically significant and cite dates..."
              className="w-full rounded-md border border-[#DEDAD0] bg-[#F7F5F0] p-3 text-sm"
            />
          </div>

          {formError && (
            <p role="alert" className="sm:col-span-2 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded p-2.5">
              {formError}
            </p>
          )}
          {formSuccess && (
            <p role="status" className="sm:col-span-2 text-xs font-medium text-teal-900 bg-teal-50 border border-teal-200 rounded p-2.5">
              {formSuccess}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-md bg-[#16181A] text-sm font-medium text-white hover:bg-[#2C3035] cursor-pointer"
            >
              Submit for Editorial Review
            </button>
          </div>
        </form>
      </section>

      {/* Editorial Moderation Queue */}
      <section aria-label="Editorial Moderation Queue" className="rounded-xl border border-[#DEDAD0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EDE6] pb-4">
          <div>
            <span className="font-mono-archival text-[11px] uppercase tracking-wider text-[#0F766E] font-semibold">
              Curator Moderation Queue
            </span>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#16181A]">
              Editorial Review Dashboard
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

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Submission status">
          {(["ALL", "PENDING_REVIEW", "NEEDS_INFO", "APPROVED", "REJECTED"] as const).map((status) => (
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
                      ) : item.status === "REJECTED" ? (
                        <XCircle className="h-3 w-3 text-rose-700" aria-hidden="true" />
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
                      className="min-h-[36px] px-3 rounded border border-[#DEDAD0] bg-[#F7F5F0] text-xs font-medium text-[#16181A] hover:border-[#0F766E] cursor-pointer"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Review ${selected.title}`}
            className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
            onClick={() => setSelected(null)}
          >
            <div
              className="h-full w-full max-w-md bg-white p-6 shadow-xl flex flex-col justify-between overflow-y-auto"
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

                <div className="mt-5">
                  <label htmlFor="review-note" className="block text-xs font-mono-archival font-medium text-[#16181A] mb-1">
                    Curator Decision Note
                  </label>
                  <textarea
                    id="review-note"
                    rows={2}
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    placeholder="Optional verification notes..."
                    className="w-full rounded-md border border-[#DEDAD0] bg-[#F7F5F0] p-2.5 text-xs"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleDecision(selected.id, "APPROVED")}
                  className="min-h-[44px] rounded-md bg-[#0F766E] text-xs font-medium text-white hover:bg-[#115E59] cursor-pointer"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision(selected.id, "NEEDS_INFO")}
                  className="min-h-[44px] rounded-md border border-[#DEDAD0] bg-[#F7F5F0] text-xs font-medium text-[#16181A] cursor-pointer"
                >
                  Needs Info
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision(selected.id, "REJECTED")}
                  className="min-h-[44px] rounded-md bg-rose-700 text-xs font-medium text-white hover:bg-rose-800 cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
