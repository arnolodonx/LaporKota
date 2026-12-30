import { Calendar, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { ReportLocationMap } from "@/components/map/ReportLocationMap";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CATEGORY_LABELS } from "@/lib/constants";
import { hasValidCoordinates } from "@/lib/coordinates";
import { COPY } from "@/lib/copy";
import { formatJakartaDateOnly, formatJakartaDateTime } from "@/lib/date";
import type { PublicTrackedReport } from "@/lib/supabase/types";

interface ReportSummaryProps {
  report: PublicTrackedReport;
  trackingCode: string;
}

export function ReportSummary({ report, trackingCode }: ReportSummaryProps) {
  return (
    <section aria-labelledby="report-summary-title" className="surface-card overflow-hidden">
      {/* Header Bar with Code & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-garis bg-permukaan/70 px-5 py-4 sm:px-6">
        <div className="space-y-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-batu">
            Kode Laporan
          </p>
          <p className="font-mono text-sm font-bold tracking-[0.08em] text-aspal sm:text-[15px]">
            {trackingCode}
          </p>
        </div>
        <StatusBadge status={report.status} size="md" />
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {/* Title & Category */}
        <div className="space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-garis bg-permukaan px-3 py-1 text-xs font-semibold text-aspal">
            <CategoryIcon category={report.category} size={14} className="text-hijau-rambu" />
            <span>{CATEGORY_LABELS[report.category]}</span>
          </span>
          <h2
            id="report-summary-title"
            className="text-xl font-bold tracking-[-0.02em] text-aspal sm:text-[22px]"
          >
            {report.title}
          </h2>
        </div>

        {/* Description */}
        <p className="max-w-[70ch] text-[15px] leading-relaxed text-batu sm:text-base">
          {report.description}
        </p>

        {/* Metadata Grid */}
        <dl className="grid gap-3.5 rounded-[10px] border border-garis bg-permukaan/50 p-4 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-2.5 sm:col-span-2">
            <MapPin
              size={17}
              strokeWidth={1.9}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-hijau-rambu"
            />
            <div>
              <dt className="text-xs font-semibold text-batu">Lokasi Kejadian</dt>
              <dd className="mt-0.5 font-medium text-aspal">
                {report.kecamatan}
                {report.kelurahan ? `, ${report.kelurahan}` : ""} — {report.addressDetail}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock
              size={17}
              strokeWidth={1.9}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-hijau-rambu"
            />
            <div>
              <dt className="text-xs font-semibold text-batu">Tanggal Dilaporkan</dt>
              <dd className="mt-0.5 font-medium text-aspal tabular-nums">
                {formatJakartaDateTime(report.createdAt)}
              </dd>
            </div>
          </div>

          {report.incidentDate ? (
            <div className="flex items-start gap-2.5">
              <Calendar
                size={17}
                strokeWidth={1.9}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-hijau-rambu"
              />
              <div>
                <dt className="text-xs font-semibold text-batu">Tanggal Kejadian</dt>
                <dd className="mt-0.5 font-medium text-aspal tabular-nums">
                  {formatJakartaDateOnly(report.incidentDate)}
                </dd>
              </div>
            </div>
          ) : null}
        </dl>

        {/* Pinpoint Location Map */}
        {hasValidCoordinates(report.latitude, report.longitude) ? (
          <div className="pt-1">
            <ReportLocationMap
              latitude={report.latitude as number}
              longitude={report.longitude as number}
              label={`${report.kecamatan} — ${report.addressDetail}`}
            />
          </div>
        ) : null}

        {/* Evidence Photo */}
        {report.photoUrl ? (
          <div className="space-y-2 pt-1">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-batu">
              Bukti Foto Pendukung
            </p>
            <div className="overflow-hidden rounded-[10px] border border-garis bg-permukaan">
              <Image
                src={report.photoUrl}
                alt={COPY.track.photoAlt}
                width={1200}
                height={800}
                unoptimized={
                  report.photoUrl.startsWith("/api/local-photo") ||
                  report.photoUrl.startsWith("http://127.0.0.1") ||
                  report.photoUrl.startsWith("http://localhost")
                }
                className="max-h-96 w-full object-cover"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
