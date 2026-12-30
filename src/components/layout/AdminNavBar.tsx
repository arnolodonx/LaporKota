import { ClipboardList, Download, History, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";

interface AdminNavBarProps {
  currentPath: "/admin" | "/admin/dashboard" | "/admin/aktivitas" | "/admin/pengaturan";
}

const ADMIN_TABS = [
  { href: "/admin/dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin" as const, label: "Manajemen Laporan", icon: ClipboardList },
  { href: "/admin/aktivitas" as const, label: "Log Aktivitas", icon: History },
  { href: "/admin/pengaturan" as const, label: "Pengaturan", icon: Settings },
];

export function AdminNavBar({ currentPath }: AdminNavBarProps) {
  return (
    <div className="border-b border-garis bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
        <nav
          aria-label="Navigasi portal admin"
          className="flex items-center gap-1 overflow-x-auto py-1"
        >
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = currentPath === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "inline-flex min-h-[42px] shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-medium no-underline transition-colors",
                  active
                    ? "border-hijau-rambu font-semibold text-hijau-rambu"
                    : "border-transparent text-batu hover:text-aspal",
                ].join(" ")}
              >
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>

        <a
          href="/api/admin/export"
          className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-[7px] border border-border-input bg-kertas px-3 text-xs font-semibold text-aspal no-underline transition-colors hover:bg-permukaan"
        >
          <Download size={14} strokeWidth={2} aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>
    </div>
  );
}
