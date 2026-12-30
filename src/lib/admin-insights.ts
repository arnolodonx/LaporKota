import "server-only";
import { REPORT_CATEGORIES, type ReportCategory } from "./constants";
import { isSupabaseConfigured } from "./local/config";
import {
  getAdminDashboardStatsLocal,
  listAuditLogsLocal,
  listRecentActivityLocal,
  listReportsForExportLocal,
} from "./local/store";
import type { AdminDashboardStats, AuditLogRow, ReportRow } from "./supabase/types";
import { createServiceClient } from "./supabase/service";
import { REPORT_STATUSES, type ReportStatus } from "./status";

export interface RecentActivityItem {
  id: string;
  reportId: string;
  reportTitle: string;
  toStatus: ReportStatus;
  note: string;
  changedAt: string;
}

export async function fetchAdminDashboardStats(): Promise<AdminDashboardStats> {
  if (!isSupabaseConfigured()) {
    return getAdminDashboardStatsLocal();
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("reports")
    .select("status, category, latitude, longitude");

  if (error) {
    throw new Error(`Gagal memuat statistik dashboard: ${error.message}`);
  }

  const stats: AdminDashboardStats = {
    total: 0,
    byStatus: {
      MENUNGGU: 0,
      DITINJAU: 0,
      DIPROSES: 0,
      SELESAI: 0,
      DITOLAK: 0,
    },
    byCategory: {
      JALAN_TROTOAR: 0,
      LAMPU_JALAN: 0,
      DRAINASE: 0,
      FASILITAS_UMUM: 0,
    },
    withCoordinates: 0,
  };

  for (const row of (data ?? []) as Array<{
    status: ReportStatus;
    category: ReportCategory;
    latitude?: number | null;
    longitude?: number | null;
  }>) {
    stats.total += 1;
    if (REPORT_STATUSES.includes(row.status)) {
      stats.byStatus[row.status] += 1;
    }
    if (REPORT_CATEGORIES.includes(row.category)) {
      stats.byCategory[row.category] += 1;
    }
    if (typeof row.latitude === "number" && typeof row.longitude === "number") {
      stats.withCoordinates += 1;
    }
  }

  return stats;
}

export async function fetchRecentActivity(limit = 8): Promise<RecentActivityItem[]> {
  if (!isSupabaseConfigured()) {
    return listRecentActivityLocal(limit);
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("status_history")
    .select("id, report_id, to_status, note, changed_at, reports(title)")
    .order("changed_at", { ascending: false })
    .limit(limit);

  if (error) {
    return [];
  }

  return (data ?? []).map((row) => {
    const typed = row as {
      id: string;
      report_id: string;
      to_status: ReportStatus;
      note: string;
      changed_at: string;
      reports?: { title?: string } | Array<{ title?: string }> | null;
    };
    const rel = Array.isArray(typed.reports) ? typed.reports[0] : typed.reports;
    return {
      id: typed.id,
      reportId: typed.report_id,
      reportTitle: rel?.title ?? "Laporan",
      toStatus: typed.to_status,
      note: typed.note,
      changedAt: typed.changed_at,
    };
  });
}

export async function fetchAuditLogs(limit = 50): Promise<AuditLogRow[]> {
  if (!isSupabaseConfigured()) {
    return listAuditLogsLocal(limit);
  }
  // Supabase audit log table can be added as a dedicated migration when required.
  return [];
}

export async function fetchReportsForExport(filters: {
  status: ReportStatus | "ALL";
  category: ReportCategory | "ALL";
  q: string;
}): Promise<ReportRow[]> {
  if (!isSupabaseConfigured()) {
    return listReportsForExportLocal(filters);
  }

  const supabase = createServiceClient();
  let query = supabase
    .from("reports")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);

  if (filters.status !== "ALL") query = query.eq("status", filters.status);
  if (filters.category !== "ALL") query = query.eq("category", filters.category);
  if (filters.q) query = query.ilike("title", `%${filters.q}%`);

  const { data, error } = await query;
  if (error) {
    throw new Error(`Gagal mengekspor laporan: ${error.message}`);
  }
  return (data ?? []) as ReportRow[];
}

/** Neutralize spreadsheet formula injection (=, +, -, @, tab, CR) */
export function escapeCsvCell(value: string | number | null | undefined): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}
