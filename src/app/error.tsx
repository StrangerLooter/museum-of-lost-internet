"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
      <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
        Archival System Notice
      </p>
      <h1 className="font-serif-display text-3xl font-semibold text-[#16181A]">
        Something interrupted this exhibit.
      </h1>
      <p className="text-sm text-[#4A4E54]">
        {error.message || "An unexpected error occurred while loading this page."}
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="min-h-[44px] px-5 rounded-md bg-[#16181A] text-sm font-medium text-white cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center px-5 rounded-md border border-[#DEDAD0] bg-white text-sm font-medium text-[#16181A]"
        >
          Return to Entrance
        </Link>
      </div>
    </div>
  );
}
