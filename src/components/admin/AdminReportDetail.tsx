"use client";

import { Lock, MapPin, Printer } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addInternalNoteAction, type UpdateStatusResult } from "@/app/actions/admin";
import { ReportLocationMap } from "@/components/map/ReportLocationMap";
import { Button } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Dialog } from "@/components/ui/Dialog";
import { Field } from "@/components/ui/Field";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Timeline } from "@/components/ui/Timeline";
import { Toast } from "@/components/ui/Toast";
import { CATEGORY_LABELS, type ReportCategory } from "@/lib/constants";
import { hasValidCoordinates } from "@/lib/coordinates";
import { COPY } from "@/lib/copy";
import { formatJakartaDateOnly, formatJakartaDateTime } from "@/lib/date";
import {
  STATUS_ACTION_LABELS,
  STATUS_LABELS,
  allowedNextStatuses,
  isTerminalStatus,
  validateStatusNote,
  type ReportStatus,
} from "@/lib/status";

export interface AdminReportDetailData {
  id: string;
  title: string;
  category: ReportCategory;
  description: string;
  kecamatan: string;
  kelurahan: string | null;
  addressDetail: string;
  latitude?: number | null;
  longitude?: number | null;
  incidentDate: string | null;
  status: ReportStatus;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  history: Array<{
    id: string;
    toStatus: ReportStatus;
    note: string;
    changedAt: string;
  }>;
  internalNotes?: Array<{
    id: string;
    authorEmail: string;
    note: string;
    createdAt: string;
  }>;
}

interface AdminReportDetailProps {
  report: AdminReportDetailData;
  onUpdateStatus: (input: {
    reportId: string;
    newStatus: ReportStatus;
    note: string;
  }) => Promise<UpdateStatusResult>;
}

export function AdminReportDetail({ report, onUpdateStatus }: AdminReportDetailProps) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [noteError, setNoteError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [pendingTerminalStatus, setPendingTerminalStatus] = useState<ReportStatus | null>(null);
  const [internalNoteText, setInternalNoteText] = useState("");
  const [internalNoteError, setInternalNoteError] = useState<string | null>(null);
  const [isSavingInternalNote, setIsSavingInternalNote] = useState(false);
  const [toast, setToast] = useState<{ message: string; variant: "success" | "error" } | null>(
    null
  );

  async function handleAddInternalNote() {
    const clean = internalNoteText.trim();
    if (clean.length < 3) {
      setInternalNoteError("Catatan internal minimal 3 karakter.");
      return;
    }
    setIsSavingInternalNote(true);
    setInternalNoteError(null);
    try {
      const res = await addInternalNoteAction({
        reportId: report.id,
        note: clean,
      });
      if (res.status === "success") {
        setInternalNoteText("");
        setToast({ message: "Catatan internal tersimpan (tidak tampil ke publik).", variant: "success" });
        router.refresh();
      } else {
        setInternalNoteError(res.error);
      }
    } catch {
      setInternalNoteError("Gagal menyimpan catatan internal.");
    } finally {
      setIsSavingInternalNote(false);
    }
  }

  const nextStatuses = allowedNextStatuses(report.status);
  const terminal = isTerminalStatus(report.status);

  async function executeStatusUpdate(targetStatus: ReportStatus) {
    setIsUpdating(true);
    setNoteError(null);
    try {
      const result = await onUpdateStatus({
        reportId: report.id,
        newStatus: targetStatus,
        note: note.trim(),
      });

      if (result.status === "success") {
        setNote("");
        setPendingTerminalStatus(null);
        setToast({ message: result.message, variant: "success" });
        router.refresh();
        return;
      }

      if (result.status === "validation_error") {
        setNoteError(result.error);
        setPendingTerminalStatus(null);
        return;
      }

      setPendingTerminalStatus(null);
      setToast({ message: result.error, variant: "error" });
    } catch {
      setPendingTerminalStatus(null);
      setToast({
        message: "Gagal memperbarui status karena gangguan jaringan.",
        variant: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  function handleActionClick(targetStatus: ReportStatus) {
    const check = validateStatusNote(targetStatus, note);
    if (!check.valid) {
      setNoteError(check.error ?? "Catatan tidak valid.");
      return;
    }

    setNoteError(null);

    if (isTerminalStatus(targetStatus)) {
      setPendingTerminalStatus(targetStatus);
      return;
    }

    void executeStatusUpdate(targetStatus);
  }

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-[10px] border border-garis bg-kertas p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={report.status} />
          <div className="flex items-center gap-3">
            <span className="text-sm text-batu">Masuk {formatJakartaDateTime(report.createdAt)}</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1 rounded-[6px] border border-garis bg-kertas px-2.5 py-1 text-xs font-semibold text-batu transition-colors hover:bg-permukaan hover:text-aspal cursor-pointer"
            >
              <Printer size={13} strokeWidth={2} aria-hidden="true" />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        <h2 className="text-xl font-bold text-aspal">{report.title}</h2>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-batu">
          <span className="inline-flex items-center gap-1.5 font-semibold text-aspal">
            <CategoryIcon category={report.category} />
            <span>{CATEGORY_LABELS[report.category]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={20} strokeWidth={1.75} aria-hidden="true" className="text-batu" />
            <span>
              {report.kecamatan}
              {report.kelurahan ? `, ${report.kelurahan}` : ""} — {report.addressDetail}
            </span>
          </span>
        </div>

        {report.incidentDate ? (
          <p className="text-sm text-batu">
            Tanggal kejadian: {formatJakartaDateOnly(report.incidentDate)}
          </p>
        ) : null}

        <p className="max-w-[70ch] text-base text-aspal">{report.description}</p>

        {hasValidCoordinates(report.latitude, report.longitude) ? (
          <div className="pt-2">
            <ReportLocationMap
              latitude={report.latitude as number}
              longitude={report.longitude as number}
              label={`${report.kecamatan} — ${report.addressDetail}`}
            />
          </div>
        ) : null}

        {report.photoUrl ? (
          <div className="pt-2">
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
              className="max-h-80 w-full rounded-[6px] border border-garis object-cover"
            />
          </div>
        ) : null}
      </section>

      <section className="space-y-4 rounded-[10px] border border-garis bg-kertas p-5 sm:p-6">
        <h3 className="text-lg font-bold text-aspal">Tindakan status</h3>

        {terminal ? (
          <div className="flex items-start gap-2.5 rounded-[6px] border border-garis bg-permukaan p-4 text-sm text-aspal">
            <Lock size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-batu" />
            <p>{COPY.adminDashboard.terminalNotice}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <Field
              id={`status-note-${report.id}`}
              label={COPY.adminDashboard.noteLabel}
              hint={COPY.adminDashboard.noteHint}
              error={noteError ?? undefined}
            >
              {({ inputProps }) => (
                <textarea
                  {...inputProps}
                  rows={3}
                  maxLength={500}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    if (noteError) setNoteError(null);
                  }}
                  placeholder="Tulis catatan peninjauan, progres, atau alasan keputusan..."
                />
              )}
            </Field>

            <div className="flex flex-wrap gap-2.5">
              {nextStatuses.map((targetStatus) => {
                const actionLabel =
                  STATUS_ACTION_LABELS[targetStatus as Exclude<ReportStatus, "MENUNGGU">];
                const variant =
                  targetStatus === "DITOLAK"
                    ? "danger"
                    : targetStatus === "SELESAI" ||
                        targetStatus === "DIPROSES" ||
                        targetStatus === "DITINJAU"
                      ? "primary"
                      : "secondary";

                return (
                  <Button
                    key={targetStatus}
                    type="button"
                    variant={
                      targetStatus === "DITINJAU" && report.status === "DIPROSES"
                        ? "secondary"
                        : variant
                    }
                    disabled={isUpdating}
                    onClick={() => handleActionClick(targetStatus)}
                  >
                    {actionLabel}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section className="space-y-4 rounded-[10px] border border-garis bg-kertas p-5 sm:p-6">
        <h3 className="text-lg font-bold text-aspal">{COPY.track.historyTitle}</h3>
        <Timeline items={report.history} currentStatus={report.status} />
      </section>

      <section className="print:hidden space-y-4 rounded-[10px] border border-amber-200 bg-amber-50/40 p-5 sm:p-6">
        <div className="space-y-0.5">
          <h3 className="flex items-center gap-2 text-base font-bold text-amber-950">
            <Lock size={16} strokeWidth={2} aria-hidden="true" className="text-amber-700" />
            <span>Catatan Internal Pengelola</span>
          </h3>
          <p className="text-xs text-amber-900/80">
            Disimpan terpisah dan tidak pernah ditampilkan pada halaman pelacakan publik.
          </p>
        </div>

        <Field
          id={`internal-note-${report.id}`}
          label="Tambah catatan internal"
          error={internalNoteError ?? undefined}
        >
          {({ inputProps }) => (
            <textarea
              {...inputProps}
              rows={2}
              maxLength={500}
              value={internalNoteText}
              onChange={(e) => {
                setInternalNoteText(e.target.value);
                if (internalNoteError) setInternalNoteError(null);
              }}
              placeholder="Catatan koordinasi internal petugas..."
            />
          )}
        </Field>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isSavingInternalNote}
          onClick={handleAddInternalNote}
        >
          {isSavingInternalNote ? "Menyimpan…" : "Simpan Catatan Internal"}
        </Button>

        {(report.internalNotes?.length ?? 0) > 0 ? (
          <ul className="space-y-2.5 border-t border-amber-200/80 pt-4">
            {report.internalNotes!.map((item) => (
              <li
                key={item.id}
                className="rounded-[8px] border border-amber-200/70 bg-white p-3 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-batu">
                  <span className="font-semibold text-aspal">{item.authorEmail}</span>
                  <time dateTime={item.createdAt} className="tabular-nums">
                    {formatJakartaDateTime(item.createdAt)}
                  </time>
                </div>
                <p className="mt-1 text-aspal">{item.note}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <Dialog
        open={pendingTerminalStatus !== null}
        title={COPY.adminDashboard.confirmTitle}
        description={
          pendingTerminalStatus
            ? `Anda akan mengubah status laporan menjadi "${STATUS_LABELS[pendingTerminalStatus]}". ${COPY.adminDashboard.confirmDescription}`
            : COPY.adminDashboard.confirmDescription
        }
        confirmLabel={COPY.adminDashboard.confirmProceed}
        cancelLabel={COPY.adminDashboard.confirmCancel}
        confirmVariant={pendingTerminalStatus === "DITOLAK" ? "danger" : "primary"}
        isLoading={isUpdating}
        onConfirm={() => {
          if (pendingTerminalStatus) {
            void executeStatusUpdate(pendingTerminalStatus);
          }
        }}
        onCancel={() => setPendingTerminalStatus(null)}
      />

      {toast ? (
        <Toast message={toast.message} variant={toast.variant} onClose={() => setToast(null)} />
      ) : null}
    </div>
  );
}
