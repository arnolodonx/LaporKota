import { Check } from "lucide-react";
import type { ReactNode } from "react";

interface FormSectionProps {
  id: string;
  stepNumber: number;
  title: string;
  description?: string;
  completed?: boolean;
  children: ReactNode;
}

export function FormSection({
  id,
  stepNumber,
  title,
  description,
  completed = false,
  children,
}: FormSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="surface-card overflow-hidden p-5 sm:p-7"
    >
      <div className="mb-6 flex items-start gap-3.5 border-b border-garis pb-4">
        <span
          aria-hidden="true"
          className={[
            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors",
            completed
              ? "bg-emerald-600 text-white"
              : "border border-hijau-border bg-hijau-muda text-hijau-rambu",
          ].join(" ")}
        >
          {completed ? <Check size={15} strokeWidth={2.5} /> : stepNumber}
        </span>
        <div className="min-w-0 flex-1 space-y-0.5">
          <h2 id={`${id}-heading`} className="text-[17px] font-bold tracking-[-0.015em] text-aspal">
            {title}
          </h2>
          {description ? <p className="text-sm text-batu">{description}</p> : null}
        </div>
      </div>

      <div className="space-y-5">{children}</div>
    </section>
  );
}
