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
    <html lang="en">
      <body className="min-h-screen bg-[#F7F5F0] text-[#16181A] flex items-center justify-center p-6 font-sans">
        <div className="max-w-lg w-full rounded-xl border border-[#DEDAD0] bg-white p-8 text-center space-y-4 shadow-sm">
          <p className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-semibold">
            Archival System Recovery
          </p>
          <h1 className="text-2xl font-semibold text-[#16181A]">
            The museum encountered an unexpected interruption.
          </h1>
          <p className="text-sm text-[#4A4E54]">
            {error.digest
              ? `Reference ID: ${error.digest}`
              : "Please reload this exhibit or return to the main entrance."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="min-h-[44px] px-5 rounded-md bg-[#16181A] text-sm font-medium text-white cursor-pointer"
            >
              Reload Exhibit
            </button>
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center px-5 rounded-md border border-[#DEDAD0] bg-[#F7F5F0] text-sm font-medium text-[#16181A]"
            >
              Museum Entrance
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
