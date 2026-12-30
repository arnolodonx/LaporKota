import { StatusBadge } from "@/components/ui/StatusBadge";
import { COPY } from "@/lib/copy";
import type { ReportStatus } from "@/lib/status";

const STATUS_GUIDE_ITEMS: readonly { status: ReportStatus; description: string }[] = [
  {
    status: "MENUNGGU",
    description: "Laporan baru masuk dan menunggu pemeriksaan awal dari admin.",
  },
  {
    status: "DITINJAU",
    description: "Admin sedang memeriksa kelengkapan informasi lokasi dan bukti pendukung.",
  },
  {
    status: "DIPROSES",
    description: "Laporan telah masuk ke tahap penanganan tindak lanjut.",
  },
  {
    status: "SELESAI",
    description: "Penanganan selesai dilakukan dan ringkasan hasil telah dicatat.",
  },
  {
    status: "DITOLAK",
    description: "Laporan tidak dapat ditindaklanjuti lebih lanjut disertai alasan dari admin.",
  },
];

export function StatusGuide() {
  return (
    <section aria-labelledby="status-guide-title" className="surface-card p-5 sm:p-6">
      <div className="mb-5 space-y-1">
        <h2 id="status-guide-title" className="text-lg font-bold tracking-[-0.015em] text-aspal">
          {COPY.track.statusGuideTitle}
        </h2>
        <p className="text-sm text-batu">
          Berikut arti setiap status yang tampil pada riwayat pelacakan laporan Anda.
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STATUS_GUIDE_ITEMS.map((item) => (
          <li
            key={item.status}
            className="flex flex-col items-start gap-2.5 rounded-[10px] border border-garis bg-permukaan/60 p-4"
          >
            <StatusBadge status={item.status} size="sm" />
            <p className="text-xs leading-relaxed text-batu sm:text-[13px]">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
