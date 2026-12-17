import React from "react";

export function CrossingRibbonBanner({
  text = "NOTHING ON THE INTERNET SHOULD BE FORGOTTEN · 1990–2026 · VERIFIED ARCHIVAL PROVENANCE",
}: {
  text?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative my-8 overflow-hidden rounded-xl border border-[#DEDAD0] bg-[#EFECE4] py-8 select-none"
    >
      <div className="-rotate-2 bg-[#16181A] py-2 text-center font-mono-archival text-xs tracking-widest text-[#F5EFE6] uppercase shadow-sm">
        {text}
      </div>
      <div className="mt-1 rotate-1 bg-[#0F766E] py-2 text-center font-mono-archival text-xs tracking-widest text-white uppercase shadow-sm">
        {text}
      </div>
    </div>
  );
}
