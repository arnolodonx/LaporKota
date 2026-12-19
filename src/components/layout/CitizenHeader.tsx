import Link from "next/link";
import { COPY } from "@/lib/copy";

interface CitizenHeaderProps {
  currentPath?: "/" | "/lapor" | "/lacak";
}

export function CitizenHeader({ currentPath }: CitizenHeaderProps) {
  return (
    <>
      <a href="#konten-utama" className="skip-link">
        {COPY.skipToContent}
      </a>
      <header className="h-16 border-b border-garis bg-kertas">
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[6px] text-lg font-bold text-aspal no-underline"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#0B6B4D" />
              <rect
                x="4.5"
                y="4.5"
                width="15"
                height="15"
                rx="3"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <rect x="7.5" y="10.75" width="9" height="2.5" rx="1" fill="#F2C230" />
            </svg>
            <span>{COPY.appName}</span>
          </Link>

          <nav aria-label="Navigasi utama" className="flex h-full items-center gap-4 sm:gap-6">
            <Link
              href="/lapor"
              aria-current={currentPath === "/lapor" ? "page" : undefined}
              className={[
                "inline-flex h-full min-h-[44px] items-center border-b-2 px-1 text-base font-medium no-underline transition-colors",
                currentPath === "/lapor"
                  ? "border-hijau-rambu font-semibold text-hijau-rambu"
                  : "border-transparent text-aspal hover:text-hijau-rambu",
              ].join(" ")}
            >
              {COPY.nav.report}
            </Link>
            <Link
              href="/lacak"
              aria-current={currentPath === "/lacak" ? "page" : undefined}
              className={[
                "inline-flex h-full min-h-[44px] items-center border-b-2 px-1 text-base font-medium no-underline transition-colors",
                currentPath === "/lacak"
                  ? "border-hijau-rambu font-semibold text-hijau-rambu"
                  : "border-transparent text-aspal hover:text-hijau-rambu",
              ].join(" ")}
            >
              {COPY.nav.track}
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
