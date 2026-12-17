import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface EditorialSectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  dark?: boolean;
}

export function EditorialSectionHeader({
  eyebrow,
  title,
  subtitle,
  href,
  linkLabel,
  dark = false,
}: EditorialSectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-current/10 pb-5">
      <div className="max-w-2xl">
        <p
          className={`font-mono-archival text-xs uppercase tracking-widest font-semibold ${
            dark ? "text-[#2DD4BF]" : "text-[#0F766E]"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-1.5 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight ${
            dark ? "text-[#F5EFE6]" : "text-[#16181A]"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-2 text-sm sm:text-base leading-relaxed ${
              dark ? "text-stone-300" : "text-[#4A4E54]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {href && linkLabel && (
        <Link
          href={href}
          className={`min-h-[44px] shrink-0 inline-flex items-center gap-2 font-mono-archival text-xs uppercase tracking-wider font-semibold hover:underline underline-offset-4 ${
            dark ? "text-[#2DD4BF]" : "text-[#0F766E]"
          }`}
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
