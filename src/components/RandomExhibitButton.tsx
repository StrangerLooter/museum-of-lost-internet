"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";

export function RandomExhibitButton({ slugs }: { slugs: string[] }) {
  const router = useRouter();

  const handleRandom = () => {
    if (slugs.length === 0) return;
    const pick = slugs[Math.floor(Math.random() * slugs.length)];
    router.push(`/archive/${pick}`);
  };

  return (
    <button
      type="button"
      onClick={handleRandom}
      className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#16181A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2C3035] transition-colors shrink-0 cursor-pointer"
    >
      <Shuffle className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
      Teleport to Random Exhibit
    </button>
  );
}
