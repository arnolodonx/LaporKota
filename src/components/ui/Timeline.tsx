import { Check, XCircle } from "lucide-react";
import { COPY } from "@/lib/copy";
import { formatJakartaDateTime } from "@/lib/date";
import { allowedNextStatuses, STATUS_LABELS, type ReportStatus } from "@/lib/status";
import { StatusIcon } from "./StatusBadge";

export interface TimelineEntry {
  id: string;
  toStatus: ReportStatus;
  note: string;
  changedAt: string;
}

interface TimelineProps {
  items: TimelineEntry[];
  currentStatus: ReportStatus;
}

const NORMAL_STAGES: readonly Exclude<ReportStatus, "DITOLAK">[] = [
  "MENUNGGU",
  "DITINJAU",
  "DIPROSES",
  "SELESAI",
];

const STAGE_DESCRIPTIONS: Record<Exclude<ReportStatus, "DITOLAK">, string> = {
  MENUNGGU: "Laporan telah diterima sistem dan menunggu antrean peninjauan admin.",
  DITINJAU: "Admin sedang memeriksa kelengkapan informasi, lokasi, dan bukti pendukung.",
  DIPROSES: "Laporan telah masuk ke tahap tindak lanjut penanganan.",
  SELESAI: "Penanganan laporan telah selesai dan catatan hasil telah dicatat.",
};

const ACTIVE_NODE_STYLE: Record<ReportStatus, string> = {
  MENUNGGU: "border-amber-500 bg-amber-50 text-amber-700 ring-4 ring-amber-100",
  DITINJAU: "border-sky-600 bg-sky-50 text-sky-700 ring-4 ring-sky-100",
  DIPROSES: "border-orange-600 bg-orange-50 text-orange-700 ring-4 ring-orange-100",
  SELESAI: "border-emerald-600 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-100",
  DITOLAK: "border-red-600 bg-red-50 text-red-700 ring-4 ring-red-100",
};

export function Timeline({ items, currentStatus }: TimelineProps) {
  const isRejected = currentStatus === "DITOLAK";

  // Map latest history entry per status for timestamps & notes
  const latestByStatus = new Map<ReportStatus, TimelineEntry>();
  for (const item of items) {
    latestByStatus.set(item.toStatus, item);
  }

  // Determine highest reached stage index along normal lifecycle
  const reachedStageIndex = isRejected
    ? Math.max(
        0,
        ...items
          .filter((item) => item.toStatus !== "DITOLAK")
          .map((item) => NORMAL_STAGES.indexOf(item.toStatus as Exclude<ReportStatus, "DITOLAK">))
      )
    : NORMAL_STAGES.indexOf(currentStatus);

  const rejectedEntry = isRejected ? latestByStatus.get("DITOLAK") : undefined;
  const nextStatuses = allowedNextStatuses(currentStatus);

  return (
    <div className="space-y-6">
      {/* Vertical Lifecycle Stepper */}
      <ol className="relative space-y-0" aria-label="Tahapan status laporan">
        {NORMAL_STAGES.map((stage, index) => {
          const entry = latestByStatus.get(stage);
          const isReached = entry !== undefined || index < reachedStageIndex;
          const isCurrent = !isRejected && currentStatus === stage;
          const isCompleted = isReached && !isCurrent;
          const isLast = index === NORMAL_STAGES.length - 1;
          const showConnector = !isLast || isRejected;
          const connectorFilled = index < reachedStageIndex;

          return (
            <li key={stage} className="relative flex gap-4 pb-7 last:pb-0">
              {/* Vertical Connector Line */}
              {showConnector ? (
                <span
                  aria-hidden="true"
                  className={[
                    "absolute left-[17px] top-[38px] bottom-0 w-[2px]",
                    connectorFilled
                      ? "bg-emerald-500"
                      : "border-l-2 border-dashed border-garis bg-transparent",
                  ].join(" ")}
                />
              ) : null}

              {/* Stage Icon Node */}
              <div
                aria-hidden="true"
                className={[
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  isCurrent
                    ? ACTIVE_NODE_STYLE[stage]
                    : isCompleted
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-garis bg-kertas text-tiang",
                ].join(" ")}
              >
                {isCompleted ? (
                  <Check size={16} strokeWidth={2.5} />
                ) : (
                  <StatusIcon status={stage} iconSize={16} />
                )}
              </div>

              {/* Stage Content */}
              <div className="min-w-0 flex-1 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={[
                        "text-[15px] font-semibold",
                        isCurrent || isCompleted ? "text-aspal" : "text-tiang",
                      ].join(" ")}
                    >
                      {STATUS_LABELS[stage]}
                    </h3>
                    {isCurrent ? (
                      <span className="inline-flex items-center rounded-full bg-hijau-muda px-2 py-0.5 text-[11px] font-semibold text-hijau-rambu">
                        Status saat ini
                      </span>
                    ) : null}
                  </div>
                  {entry ? (
                    <time
                      dateTime={entry.changedAt}
                      className="text-xs font-medium text-batu tabular-nums"
                    >
                      {formatJakartaDateTime(entry.changedAt)}
                    </time>
                  ) : (
                    <span className="text-xs text-tiang">Belum tercapai</span>
                  )}
                </div>

                {entry?.note ? (
                  <div className="mt-2 rounded-[8px] border border-garis bg-permukaan px-3.5 py-2.5 text-sm text-aspal">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-batu">
                      Catatan peninjauan
                    </p>
                    <p className="mt-1 leading-relaxed">{entry.note}</p>
                  </div>
                ) : isCurrent || isCompleted ? (
                  <p className="mt-1 text-sm text-batu">{STAGE_DESCRIPTIONS[stage]}</p>
                ) : (
                  <p className="mt-0.5 text-sm text-tiang">{STAGE_DESCRIPTIONS[stage]}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Dedicated Handling Card for DITOLAK (Tidak Dapat Ditindaklanjuti) */}
      {isRejected ? (
        <div
          role="status"
          className="rounded-[12px] border border-red-200 bg-red-50/80 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-red-600 bg-white text-red-600">
              <XCircle size={18} strokeWidth={2} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-bold text-red-900">
                  {STATUS_LABELS.DITOLAK}
                </h3>
                {rejectedEntry ? (
                  <time
                    dateTime={rejectedEntry.changedAt}
                    className="text-xs font-medium text-red-800/80 tabular-nums"
                  >
                    {formatJakartaDateTime(rejectedEntry.changedAt)}
                  </time>
                ) : null}
              </div>
              <p className="text-sm text-red-900/90">
                Laporan ini dihentikan dari alur penanganan normal karena tidak dapat
                ditindaklanjuti lebih lanjut.
              </p>
              {rejectedEntry?.note ? (
                <div className="mt-2 rounded-[8px] border border-red-200/80 bg-white px-3.5 py-2.5 text-sm text-aspal">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-red-700">
                    Alasan keputusan
                  </p>
                  <p className="mt-1 leading-relaxed">{rejectedEntry.note}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {!isRejected && nextStatuses.length > 0 ? (
        <div className="rounded-[8px] border border-dashed border-garis bg-permukaan/70 px-3.5 py-2.5 text-xs text-batu">
          <span className="font-semibold text-aspal">{COPY.track.nextPossibleLabel}:</span>{" "}
          {nextStatuses.map((status) => STATUS_LABELS[status]).join(" atau ")}
        </div>
      ) : null}

      {/* Full Chronological Log if multiple updates happened (e.g. returned to DITINJAU) */}
      {items.length > latestByStatus.size ? (
        <div className="border-t border-garis pt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-batu">
            Log Perubahan Lengkap ({items.length})
          </p>
          <ul className="space-y-2.5 text-sm">
            {items.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 rounded-[8px] border border-garis bg-permukaan px-3.5 py-2.5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="space-y-0.5">
                  <span className="font-semibold text-aspal">{STATUS_LABELS[entry.toStatus]}</span>
                  {entry.note ? <p className="text-batu">{entry.note}</p> : null}
                </div>
                <time
                  dateTime={entry.changedAt}
                  className="shrink-0 text-xs text-batu tabular-nums"
                >
                  {formatJakartaDateTime(entry.changedAt)}
                </time>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
