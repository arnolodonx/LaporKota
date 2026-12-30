import { CheckCircle2, Clock, Eye, Wrench, XCircle } from "lucide-react";
import { STATUS_LABELS, type ReportStatus } from "@/lib/status";

interface StatusBadgeProps {
  status: ReportStatus;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const STATUS_STYLE: Record<ReportStatus, string> = {
  MENUNGGU: "bg-amber-50 text-amber-900 border-amber-200",
  DITINJAU: "bg-sky-50 text-sky-900 border-sky-200",
  DIPROSES: "bg-orange-50 text-orange-900 border-orange-200",
  SELESAI: "bg-emerald-50 text-emerald-900 border-emerald-200",
  DITOLAK: "bg-red-50 text-red-900 border-red-200",
};

const STATUS_ICON_COLOR: Record<ReportStatus, string> = {
  MENUNGGU: "text-amber-600",
  DITINJAU: "text-sky-600",
  DIPROSES: "text-orange-600",
  SELESAI: "text-emerald-600",
  DITOLAK: "text-red-600",
};

export function StatusIcon({
  status,
  iconSize,
  className = "",
}: {
  status: ReportStatus;
  iconSize: number;
  className?: string;
}) {
  const props = {
    size: iconSize,
    strokeWidth: 2,
    "aria-hidden": true as const,
    className: `shrink-0 ${className}`,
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
  const sizeClass =
    size === "lg"
      ? "gap-2 px-3.5 py-2 text-[15px]"
      : size === "md"
        ? "gap-1.5 px-3 py-1.5 text-sm"
        : "gap-1.5 px-2.5 py-1 text-[13px]";
  const iconSize = size === "lg" ? 18 : size === "md" ? 16 : 14;

  return (
    <span
      className={[
        "inline-flex items-center whitespace-nowrap rounded-full border font-semibold leading-none",
        sizeClass,
        STATUS_STYLE[status],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <StatusIcon status={status} iconSize={iconSize} className={STATUS_ICON_COLOR[status]} />
      <span>{STATUS_LABELS[status]}</span>
    </span>
  );
}
