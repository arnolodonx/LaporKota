import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { AdminNavBar } from "@/components/layout/AdminNavBar";
import { fetchAuditLogs } from "@/lib/admin-insights";
import { formatJakartaDateTime } from "@/lib/date";
import { isSupabaseConfigured } from "@/lib/local/config";
import { getAdminSession } from "@/lib/supabase/auth-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Log Aktivitas Admin",
  description: "Catatan audit aktivitas pengelolaan laporan LaporKota.",
  robots: { index: false, follow: false },
};

const ACTION_BADGE: Record<string, string> = {
  LOGIN_SUCCESS: "bg-emerald-50 text-emerald-800 border-emerald-200",
  LOGIN_FAILED: "bg-red-50 text-red-800 border-red-200",
  STATUS_UPDATED: "bg-sky-50 text-sky-800 border-sky-200",
  INTERNAL_NOTE_ADDED: "bg-amber-50 text-amber-800 border-amber-200",
};

export default async function AdminActivityLogsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/masuk");
  }

  const logs = await fetchAuditLogs(100);
  const isLocalMode = !isSupabaseConfigured();

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <AdminHeader adminEmail={session.email} />
      <AdminNavBar currentPath="/admin/aktivitas" />

      <main id="konten-utama" className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6">
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-aspal">
              Log Aktivitas &amp; Audit
            </h1>
            <p className="text-sm text-batu">
              Riwayat tindakan administratif bersifat append-only dan tidak dapat diubah melalui
              antarmuka admin.
            </p>
          </div>

          {!isLocalMode && logs.length === 0 ? (
            <div className="surface-card flex items-start gap-3 p-6 text-sm text-batu">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-hijau-rambu" />
              <p>
                Pada mode Supabase, riwayat perubahan status tersimpan secara persisten di tabel{" "}
                <code className="font-mono text-aspal">status_history</code>. Tambahkan migrasi
                tabel <code className="font-mono text-aspal">audit_logs</code> bila diperlukan log
                autentikasi terpusat.
              </p>
            </div>
          ) : logs.length === 0 ? (
            <div className="surface-card p-8 text-center text-sm text-batu">
              Belum ada aktivitas audit yang tercatat. Coba lakukan perubahan status atau tambahkan
              catatan internal pada salah satu laporan.
            </div>
          ) : (
            <div className="surface-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-garis bg-permukaan text-aspal">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Waktu
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Aksi
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Pengelola
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Keterangan
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-garis">
                    {logs.map((entry) => (
                      <tr key={entry.id} className="hover:bg-permukaan/60">
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-batu tabular-nums">
                          {formatJakartaDateTime(entry.created_at)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={[
                              "inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold",
                              ACTION_BADGE[entry.action] ??
                                "border-garis bg-permukaan text-aspal",
                            ].join(" ")}
                          >
                            {entry.action}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium text-aspal">{entry.actor_email}</td>
                        <td className="px-4 py-3 text-batu">{entry.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
