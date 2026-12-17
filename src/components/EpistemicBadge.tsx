import { EpistemicType, PreservationStatus } from "@/lib/domain/types";

const EPISTEMIC_LABELS: Record<
  EpistemicType,
  { label: string; className: string }
> = {
  VERIFIED_FACT: {
    label: "Verified Capture / Fact",
    className: "bg-teal-50 text-teal-800 border-teal-200",
  },
  HISTORICAL_INTERPRETATION: {
    label: "Historical Context",
    className: "bg-stone-100 text-stone-800 border-stone-300",
  },
  COMMUNITY_SUBMITTED: {
    label: "Community Contributed",
    className: "bg-sky-50 text-sky-800 border-sky-200",
  },
  AI_GENERATED_SUMMARY: {
    label: "AI-Assisted Summary",
    className: "bg-amber-50 text-amber-900 border-amber-300",
  },
  AI_RECONSTRUCTION: {
    label: "AI Reconstruction (Speculative)",
    className: "bg-amber-100 text-amber-950 border-amber-400",
  },
  DISPUTED: {
    label: "Disputed Record",
    className: "bg-rose-50 text-rose-900 border-rose-300",
  },
};

const PRESERVATION_LABELS: Record<
  PreservationStatus,
  { label: string; className: string }
> = {
  ARCHIVED_INTERACTIVE: {
    label: "Interactive Archive",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  PARTIALLY_ARCHIVED: {
    label: "Partially Archived",
    className: "bg-teal-50 text-teal-800 border-teal-200",
  },
  SCREENSHOT_ONLY: {
    label: "Screenshots / Metadata Only",
    className: "bg-amber-50 text-amber-900 border-amber-200",
  },
  LOST: {
    label: "Lost / Unrecovered",
    className: "bg-rose-50 text-rose-900 border-rose-200",
  },
};

export function EpistemicBadge({ type }: { type: EpistemicType }) {
  const config = EPISTEMIC_LABELS[type];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded border text-xs font-mono-archival font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}

export function PreservationBadge({ status }: { status: PreservationStatus }) {
  const config = PRESERVATION_LABELS[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded border text-xs font-mono-archival font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}
