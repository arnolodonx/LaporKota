import { ArrowUpRight, LogOut } from "lucide-react";
import Link from "next/link";
import { adminLogoutAction } from "@/app/actions/admin";
import { COPY } from "@/lib/copy";

interface AdminHeaderProps {
  adminEmail?: string;
}

export function AdminHeader({ adminEmail }: AdminHeaderProps) {
  return (
    <>
      <a href="#konten-utama" className="skip-link">
        {COPY.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-garis bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[8px] px-1 text-base font-bold tracking-[-0.02em] text-aspal no-underline sm:text-lg"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="28" height="28" rx="8" fill="#065F46" />
                <path
                  d="M14 7.5C10.96 7.5 8.5 9.96 8.5 13C8.5 16.95 14 21 14 21C14 21 19.5 16.95 19.5 13C19.5 9.96 17.04 7.5 14 7.5Z"
                  fill="#FFFFFF"
                />
                <circle cx="14" cy="12.75" r="2.25" fill="#065F46" />
                <circle cx="14" cy="12.75" r="1" fill="#F59E0B" />
              </svg>
              <span>
                Lapor<span className="text-hijau-rambu">Kota</span>
              </span>
              <span className="rounded-full border border-hijau-border bg-hijau-muda px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-hijau-rambu">
                Admin
              </span>
            </Link>
            {adminEmail ? (
              <span className="hidden truncate border-l border-garis pl-3 text-sm text-batu sm:inline">
                {adminEmail}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-[8px] px-3 text-sm font-medium text-batu no-underline transition-colors hover:bg-permukaan hover:text-aspal"
            >
              <span className="hidden sm:inline">Situs warga</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            <form action={adminLogoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-border-input bg-kertas px-3 text-sm font-semibold text-aspal transition-colors hover:bg-permukaan"
              >
                <LogOut size={15} strokeWidth={2} aria-hidden="true" />
                <span>{COPY.adminDashboard.logoutButton}</span>
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
}
