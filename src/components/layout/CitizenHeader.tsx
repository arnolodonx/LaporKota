"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getButtonClasses } from "@/components/ui/Button";
import { COPY } from "@/lib/copy";

interface CitizenHeaderProps {
  currentPath?: "/" | "/lapor" | "/lacak";
}

function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="8" fill="#065F46" />
      <rect
        x="4.5"
        y="4.5"
        width="19"
        height="19"
        rx="5"
        stroke="#FFFFFF"
        strokeOpacity="0.3"
        strokeWidth="1.25"
      />
      <path
        d="M14 7.5C10.96 7.5 8.5 9.96 8.5 13C8.5 16.95 14 21 14 21C14 21 19.5 16.95 19.5 13C19.5 9.96 17.04 7.5 14 7.5Z"
        fill="#FFFFFF"
      />
      <circle cx="14" cy="12.75" r="2.25" fill="#065F46" />
      <circle cx="14" cy="12.75" r="1" fill="#F59E0B" />
    </svg>
  );
}

const NAV_ITEMS = [
  { href: "/" as const, label: COPY.nav.home },
  { href: "/lapor" as const, label: COPY.nav.report },
  { href: "/lacak" as const, label: COPY.nav.track },
];

export function CitizenHeader({ currentPath }: CitizenHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a href="#konten-utama" className="skip-link">
        {COPY.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-garis/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[8px] pr-2 text-lg font-bold tracking-[-0.02em] text-aspal no-underline transition-opacity hover:opacity-85"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark />
            <span>
              Lapor<span className="text-hijau-rambu">Kota</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    "inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-[15px] font-medium no-underline transition-colors",
                    isActive
                      ? "bg-hijau-muda font-semibold text-hijau-rambu"
                      : "text-batu hover:bg-permukaan hover:text-aspal",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden items-center md:flex">
            <Link href="/lapor" className={getButtonClasses("primary", "", "sm")}>
              {COPY.nav.report}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-garis bg-kertas text-aspal transition-colors hover:bg-permukaan md:hidden"
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <nav
            id="mobile-nav-menu"
            aria-label="Navigasi mobile"
            className="border-t border-garis bg-kertas px-5 pb-5 pt-3 shadow-[0_12px_24px_-8px_rgba(20,28,31,0.12)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "flex min-h-[46px] items-center rounded-[8px] px-3.5 text-[15px] font-medium no-underline transition-colors",
                      isActive
                        ? "bg-hijau-muda font-semibold text-hijau-rambu"
                        : "text-aspal hover:bg-permukaan",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-garis pt-3">
                <Link
                  href="/lapor"
                  onClick={() => setMobileOpen(false)}
                  className={getButtonClasses("primary", "w-full", "md")}
                >
                  {COPY.nav.report}
                </Link>
              </div>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
