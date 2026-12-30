"use client";

import { ChevronDown, LogIn, Menu, Search, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CityEmblem } from "@/components/layout/CityEmblem";
import { getButtonClasses } from "@/components/ui/Button";
import { COPY } from "@/lib/copy";

interface CitizenHeaderProps {
  currentPath?: "/" | "/lapor" | "/lacak" | "/informasi" | "/privasi";
}

const NAV_ITEMS = [
  { href: "/" as const, label: COPY.nav.home },
  { href: "/lapor" as const, label: COPY.nav.report },
  { href: "/lacak" as const, label: COPY.nav.track },
  { href: "/informasi" as const, label: "Informasi" },
];

export function CitizenHeader({ currentPath }: CitizenHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const loginRef = useRef<HTMLDivElement | null>(null);

  // Close login dropdown on outside click or Escape key
  useEffect(() => {
    if (!loginOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (loginRef.current && !loginRef.current.contains(event.target as Node)) {
        setLoginOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLoginOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [loginOpen]);

  return (
    <>
      <a href="#konten-utama" className="skip-link">
        {COPY.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-garis/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Logo + Lambang Kota Bandar Lampung */}
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[8px] pr-2 text-aspal no-underline transition-opacity hover:opacity-90"
            onClick={() => {
              setMobileOpen(false);
              setLoginOpen(false);
            }}
          >
            <CityEmblem size={30} />
            <span className="h-7 w-[1px] bg-garis" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="text-[17px] font-bold tracking-[-0.02em]">
                Lapor<span className="text-hijau-rambu">Kota</span>
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-[0.02em] text-batu">
                Bandar Lampung
              </span>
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

          {/* Desktop Actions: Masuk Dropdown + Buat Laporan */}
          <div className="hidden items-center gap-2 md:flex">
            <div ref={loginRef} className="relative">
              <button
                type="button"
                onClick={() => setLoginOpen((prev) => !prev)}
                aria-expanded={loginOpen}
                aria-haspopup="menu"
                aria-controls="header-login-menu"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-border-input bg-kertas px-3 py-2 text-sm font-semibold text-aspal transition-colors hover:border-tiang hover:bg-permukaan"
              >
                <LogIn size={15} strokeWidth={2} aria-hidden="true" className="text-hijau-rambu" />
                <span>Masuk</span>
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  aria-hidden="true"
                  className={`text-batu transition-transform duration-150 ${loginOpen ? "rotate-180" : ""}`}
                />
              </button>

              {loginOpen ? (
                <div
                  id="header-login-menu"
                  role="menu"
                  aria-label="Pilihan akses portal"
                  className="absolute right-0 mt-2 w-72 overflow-hidden rounded-[12px] border border-garis bg-kertas p-1.5 shadow-[0_12px_28px_-8px_rgba(20,28,31,0.18)]"
                >
                  <Link
                    href="/lacak"
                    role="menuitem"
                    onClick={() => setLoginOpen(false)}
                    className="flex items-start gap-3 rounded-[8px] px-3 py-2.5 text-left no-underline transition-colors hover:bg-permukaan"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-hijau-border bg-hijau-muda text-hijau-rambu">
                      <Search size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-aspal">Akses Warga / User</span>
                      <span className="text-xs text-batu">
                        Pantau laporan dengan kode (tanpa akun)
                      </span>
                    </span>
                  </Link>

                  <div className="my-1 border-t border-garis" />

                  <Link
                    href="/admin/masuk"
                    role="menuitem"
                    onClick={() => setLoginOpen(false)}
                    className="flex items-start gap-3 rounded-[8px] px-3 py-2.5 text-left no-underline transition-colors hover:bg-permukaan"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-garis bg-permukaan text-aspal">
                      <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-aspal">Masuk Admin</span>
                      <span className="text-xs text-batu">
                        Portal pengelola &amp; verifikasi laporan
                      </span>
                    </span>
                  </Link>
                </div>
              ) : null}
            </div>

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

              <div className="mt-2 space-y-2 border-t border-garis pt-3">
                <p className="px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-batu">
                  Akses Portal
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/lacak"
                    onClick={() => setMobileOpen(false)}
                    className={getButtonClasses("secondary", "w-full", "sm")}
                  >
                    <Search size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Warga</span>
                  </Link>
                  <Link
                    href="/admin/masuk"
                    onClick={() => setMobileOpen(false)}
                    className={getButtonClasses("secondary", "w-full", "sm")}
                  >
                    <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Admin</span>
                  </Link>
                </div>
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
