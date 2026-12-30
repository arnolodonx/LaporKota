import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  MapPin,
  Wrench,
  XCircle,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { AdminNavBar } from "@/components/layout/AdminNavBar";
import { getButtonClasses } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { fetchAdminDashboardStats, fetchRecentActivity } from "@/lib/admin-insights";
import { CATEGORY_LABELS, REPORT_CATEGORIES } from "@/lib/constants";
import { formatJakartaDateTime } from "@/lib/date";
import { getAdminSession } from "@/lib/supabase/auth-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  description: "Ringkasan statistik dan aktivitas laporan fasilitas publik LaporKota.",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardOverviewPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/masuk");
  }

  const [stats, recentActivity] = await Promise.all([
    fetchAdminDashboardStats(),
    fetchRecentActivity(8),
  ]);

  const statCards = [
    {
      label: "Total Laporan",
      value: stats.total,
      icon: ClipboardList,
      tone: "text-aspal bg-permukaan border-garis",
      href: "/admin",
    },
    {
      label: "Menunggu Ditinjau",
      value: stats.byStatus.MENUNGGU,
      icon: Clock,
      tone: "text-amber-700 bg-amber-50 border-amber-200",
      href: "/admin?status=MENUNGGU",
    },
    {
      label: "Sedang Ditinjau",
      value: stats.byStatus.DITINJAU,
      icon: Eye,
      tone: "text-sky-700 bg-sky-50 border-sky-200",
      href: "/admin?status=DITINJAU",
    },
    {
      label: "Sedang Diproses",
      value: stats.byStatus.DIPROSES,
      icon: Wrench,
      tone: "text-orange-700 bg-orange-50 border-orange-200",
      href: "/admin?status=DIPROSES",
    },
    {
      label: "Selesai",
      value: stats.byStatus.SELESAI,
      icon: CheckCircle2,
      tone: "text-emerald-700 bg-emerald-50 border-emerald-200",
      href: "/admin?status=SELESAI",
    },
    {
      label: "Tidak Ditindaklanjuti",
      value: stats.byStatus.DITOLAK,
      icon: XCircle,
      tone: "text-red-700 bg-red-50 border-red-200",
      href: "/admin?status=DITOLAK",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <AdminHeader adminEmail={session.email} />
      <AdminNavBar currentPath="/admin/dashboard" />

      <main id="konten-utama" className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6">
        <div className="space-y-6">
          {/* Header Row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-[-0.02em] text-aspal">
                Ringkasan Operasional
              </h1>
              <p className="text-sm text-batu">
                Statistik dihitung langsung dari data laporan yang tersimpan di sistem.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/admin?status=MENUNGGU" className={getButtonClasses("primary", "", "sm")}>
                <span>Tinjau Laporan Baru</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link href="/admin" className={getButtonClasses("secondary", "", "sm")}>
                Semua Laporan
              </Link>
            </div>
          </div>

          {/* 6 KPI Summary Cards */}
          <section
            aria-label="Statistik status laporan"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
          >
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="surface-card group flex flex-col justify-between gap-3 p-4 no-underline transition-all hover:-translate-y-0.5 hover:border-hijau-border"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={[
                        "inline-flex h-8 w-8 items-center justify-center rounded-[8px] border",
                        card.tone,
                      ].join(" ")}
                    >
                      <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold text-aspal tabular-nums">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-batu">{card.label}</p>
                  </div>
                </Link>
              );
            })}
          </section>

          {/* Category Breakdown + Recent Activity */}
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Category Distribution */}
            <section className="surface-card space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-garis pb-3">
                <div>
                  <h2 className="text-base font-bold text-aspal">Distribusi per Kategori</h2>
                  <p className="text-xs text-batu">Sebaran jenis fasilitas publik yang dilaporkan</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-hijau-border bg-hijau-muda px-2.5 py-1 text-[11px] font-semibold text-hijau-rambu">
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  <span className="tabular-nums">{stats.withCoordinates} berkoordinat</span>
                </span>
              </div>

              <ul className="space-y-4">
                {REPORT_CATEGORIES.map((category) => {
                  const count = stats.byCategory[category];
                  const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                  return (
                    <li key={category} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-2 font-medium text-aspal">
                          <CategoryIcon category={category} size={16} className="text-hijau-rambu" />
                          <span>{CATEGORY_LABELS[category]}</span>
                        </span>
                        <span className="font-mono text-xs font-semibold text-batu tabular-nums">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-permukaan border border-garis/70">
                        <div
                          className="h-full rounded-full bg-hijau-rambu transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Recent Activity */}
            <section className="surface-card space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-garis pb-3">
                <div>
                  <h2 className="text-base font-bold text-aspal">Aktivitas Laporan Terbaru</h2>
                  <p className="text-xs text-batu">Perubahan status dan laporan masuk terkini</p>
                </div>
                <Link
                  href="/admin/aktivitas"
                  className="text-xs font-semibold text-hijau-rambu hover:underline"
                >
                  Log Audit →
                </Link>
              </div>

              {recentActivity.length === 0 ? (
                <p className="text-sm text-batu">Belum ada aktivitas tercatat.</p>
              ) : (
                <ul className="divide-y divide-garis">
                  {recentActivity.map((item) => (
                    <li key={item.id} className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Link
                          href={`/admin/laporan/${item.reportId}`}
                          className="truncate text-sm font-semibold text-aspal hover:text-hijau-rambu"
                        >
                          {item.reportTitle}
                        </Link>
                        <StatusBadge status={item.toStatus} size="sm" />
                      </div>
                      {item.note ? (
                        <p className="line-clamp-2 text-xs text-batu">{item.note}</p>
                      ) : null}
                      <time
                        dateTime={item.changedAt}
                        className="text-[11px] font-medium text-tiang tabular-nums"
                      >
                        {formatJakartaDateTime(item.changedAt)}
                      </time>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
