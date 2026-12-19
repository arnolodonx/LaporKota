import { CheckCircle2, Clock, Eye, Wrench, XCircle } from "lucide-react";
import { STATUS_LABELS, type ReportStatus } from "@/lib/status";

interface StatusBadgeProps {
  status: ReportStatus;
  size?: "sm" | "lg";
  className?: string;
}

const STATUS_STYLE: Record<ReportStatus, string> = {
  MENUNGGU: "bg-kuning-marka text-aspal",
  DITINJAU: "bg-biru-tinjau text-white",
  DIPROSES: "bg-oranye-proses text-white",
  SELESAI: "bg-hijau-rambu text-white",
  DITOLAK: "bg-merah-rambu text-white",
};

function StatusIcon({ status, iconSize }: { status: ReportStatus; iconSize: number }) {
  const props = {
    size: iconSize,
    strokeWidth: 1.75,
    "aria-hidden": true as const,
    className: "shrink-0",
  };
  switch (status) {
    case "MENUNGGU":
      return <Clock {...props} />;
    case "DITINJAU":
      return <Eye {...props} />;
    case "DIPROSES":
      return <Wrench {...props} />;
    case "SELESAI":
      return <CheckCircle2 {...props} />;
    case "DITOLAK":
      return <XCircle {...props} />;
  }
}

export function StatusBadge({ status, size = "sm", className = "" }: StatusBadgeProps) {
  const isLarge = size === "lg";
  return (
    <span
      className={[
        "inline-flex items-center whitespace-nowrap rounded-[6px] font-semibold leading-none",
        isLarge ? "gap-2 px-3.5 py-2 text-base" : "gap-1.5 px-2.5 py-1.5 text-sm",
        STATUS_STYLE[status],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <StatusIcon status={status} iconSize={isLarge ? 20 : 16} />
      <span>{STATUS_LABELS[status]}</span>
    </span>
  );
}
