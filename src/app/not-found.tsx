import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
      <p className="font-mono-archival text-xs uppercase tracking-widest text-[#0F766E] font-semibold">
        HTTP 404 · Unarchived Route
      </p>
      <h1 className="font-serif-display text-4xl font-semibold text-[#16181A]">
        This corner of the web is missing.
      </h1>
      <p className="text-sm text-[#4A4E54]">
        The exhibit or page you requested could not be found in the current
        collection.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/archive"
          className="min-h-[44px] inline-flex items-center px-5 rounded-md bg-[#16181A] text-sm font-medium text-white"
        >
          Browse Archive
        </Link>
        <Link
          href="/search"
          className="min-h-[44px] inline-flex items-center px-5 rounded-md border border-[#DEDAD0] bg-white text-sm font-medium text-[#16181A]"
        >
          Search Museum
        </Link>
      </div>
    </div>
  );
}
