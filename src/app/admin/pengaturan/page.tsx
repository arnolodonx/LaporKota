import { Database, Lock, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { AdminNavBar } from "@/components/layout/AdminNavBar";
import { isSupabaseConfigured } from "@/lib/local/config";
import { getAdminSession } from "@/lib/supabase/auth-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pengaturan Sistem",
  description: "Ringkasan konfigurasi operasional dan keamanan sistem LaporKota.",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/masuk");
  }

  const supabaseActive = isSupabaseConfigured();

  const items = [
    {
      icon: MapPin,
      title: "Identitas & Wilayah Layanan",
      rows: [
        { label: "Nama Aplikasi", value: "LaporKota" },
        { label: "Wilayah Layanan", value: "Kota Bandar Lampung (20 Kecamatan)" },
        {
          label: "Status Penetapan",
          value: "Prototipe Sistem Informasi Pengaduan Fasilitas Publik — Proyek Akademik",
        },
      ],
    },
    {
      icon: Database,
      title: "Mode Penyimpanan & Infrastruktur",
      rows: [
        {
          label: "Backend Data",
          value: supabaseActive ? "Supabase PostgreSQL (RLS Aktif)" : "Mode Pembelajaran Lokal (JSON)",
        },
        {
          label: "Penyimpanan Foto",
          value: supabaseActive
            ? "Private Bucket Supabase Storage (Signed URL)"
            : "Direktori Lokal Bertanda Tangan HMAC",
        },
        { label: "Batas Ukuran Foto", value: "2 MB (JPEG, PNG, WebP → WebP tanpa EXIF)" },
      ],
    },
    {
      icon: Lock,
      title: "Keamanan & Pembatasan Akses",
      rows: [
        { label: "Autentikasi Admin", value: "HTTP-only Cookie Session, Server-side Check" },
        { label: "Rate Limit Submit", value: "10 laporan / 10 menit per IP" },
        { label: "Rate Limit Tracking", value: "30 permintaan / menit per IP" },
        { label: "Rate Limit Login", value: "8 percobaan / 5 menit per IP" },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <AdminHeader adminEmail={session.email} />
      <AdminNavBar currentPath="/admin/pengaturan" />

      <main id="konten-utama" className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-6 sm:px-6">
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-aspal">Pengaturan Sistem</h1>
            <p className="text-sm text-batu">
              Konfigurasi keamanan dikelola melalui variabel lingkungan server dan tidak dapat
              diubah dari antarmuka browser.
            </p>
          </div>

          <div className="space-y-4">
            {items.map((group) => {
              const Icon = group.icon;
              return (
                <section key={group.title} className="surface-card overflow-hidden">
                  <div className="flex items-center gap-2.5 border-b border-garis bg-permukaan/70 px-5 py-3.5">
                    <Icon size={17} className="text-hijau-rambu" aria-hidden="true" />
                    <h2 className="text-sm font-bold text-aspal">{group.title}</h2>
                  </div>
                  <dl className="divide-y divide-garis text-sm">
                    {group.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-0.5 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <dt className="font-medium text-batu">{row.label}</dt>
                        <dd className="font-semibold text-aspal sm:text-right">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              );
            })}
          </div>

          <div className="rounded-[12px] border border-hijau-border bg-hijau-muda/70 p-4 text-sm text-aspal">
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-hijau-rambu" aria-hidden="true" />
              <p>
                Kredensial sensitif seperti{" "}
                <code className="font-mono text-xs">SUPABASE_SERVICE_ROLE_KEY</code> dan{" "}
                <code className="font-mono text-xs">LOCAL_SESSION_SECRET</code> tidak pernah
                ditampilkan di halaman ini atau dikirim ke browser.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
