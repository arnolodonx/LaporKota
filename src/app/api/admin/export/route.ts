import { NextResponse, type NextRequest } from "next/server";
import { escapeCsvCell, fetchReportsForExport } from "@/lib/admin-insights";
import { CATEGORY_LABELS, REPORT_CATEGORIES, type ReportCategory } from "@/lib/constants";
import { formatCoordinates, hasValidCoordinates } from "@/lib/coordinates";
import { REPORT_STATUSES, STATUS_LABELS, type ReportStatus } from "@/lib/status";
import { requireAdminSession } from "@/lib/supabase/auth-server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const rawStatus = sp.get("status") ?? "";
  const status: ReportStatus | "ALL" = REPORT_STATUSES.includes(rawStatus as ReportStatus)
    ? (rawStatus as ReportStatus)
    : "ALL";

  const rawCategory = sp.get("category") ?? "";
  const category: ReportCategory | "ALL" = REPORT_CATEGORIES.includes(
    rawCategory as ReportCategory
  )
    ? (rawCategory as ReportCategory)
    : "ALL";

  const q = (sp.get("q") ?? "").trim().slice(0, 100);

  const reports = await fetchReportsForExport({ status, category, q });

  const header = [
    "ID",
    "Judul",
    "Kategori",
    "Status",
    "Kecamatan",
    "Kelurahan",
    "Detail Lokasi",
    "Koordinat",
    "Tanggal Kejadian",
    "Tanggal Lapor",
    "Terakhir Diperbarui",
  ].map(escapeCsvCell);

  const rows = reports.map((r) =>
    [
      r.id,
      r.title,
      CATEGORY_LABELS[r.category],
      STATUS_LABELS[r.status],
      r.kecamatan,
      r.kelurahan ?? "",
      r.address_detail,
      hasValidCoordinates(r.latitude, r.longitude)
        ? formatCoordinates(r.latitude as number, r.longitude as number)
        : "",
      r.incident_date ?? "",
      r.created_at,
      r.updated_at,
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  const csvContent = "\uFEFF" + [header.join(","), ...rows].join("\r\n");
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="laporkota-laporan-${dateStamp}.csv"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
