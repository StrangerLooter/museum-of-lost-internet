import Link from "next/link";

export function MuseumFooter() {
  return (
    <footer className="border-t border-[#DEDAD0] bg-[#EFECE4] text-[#4A4E54]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <p className="font-serif-display text-lg font-semibold text-[#16181A]">
              The Museum of Lost Internet
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed">
              &ldquo;Nothing on the internet should be forgotten.&rdquo; An
              independent digital museum dedicated to preserving internet
              history with verified archival provenance.
            </p>
          </div>

          <div>
            <h2 className="font-mono-archival text-xs uppercase tracking-wider text-[#16181A] font-semibold">
              Collections
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/timeline" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Internet Time Machine
                </Link>
              </li>
              <li>
                <Link href="/archive" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Lost Websites Archive
                </Link>
              </li>
              <li>
                <Link href="/communities" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Forgotten Communities
                </Link>
              </li>
              <li>
                <Link href="/artifacts" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Digital Artifacts Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono-archival text-xs uppercase tracking-wider text-[#16181A] font-semibold">
              Institution &amp; Ethics
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  About the Museum
                </Link>
              </li>
              <li>
                <Link href="/sources" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Sources &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/contribute" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Submit an Exhibit
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#16181A] underline-offset-4 hover:underline">
                  Terms &amp; Takedowns
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DEDAD0] flex flex-col sm:flex-row justify-between gap-4 text-xs font-mono-archival">
          <p>Phase 1 Core 2D Archive — WCAG 2.2 AA &amp; Provenance-First Architecture</p>
          <p>Archival links reference the Internet Archive Wayback Machine.</p>
        </div>
      </div>
    </footer>
  );
}
