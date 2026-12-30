import { FileText, MapPinSearch, SearchCheck } from "lucide-react";

interface ProcessStepProps {
  stepNumber: number;
  title: string;
  description: string;
  isLast?: boolean;
}

function StepIcon({ stepNumber }: { stepNumber: number }) {
  const props = {
    size: 20,
    strokeWidth: 1.85,
    "aria-hidden": true as const,
    className: "text-hijau-rambu",
  };
  if (stepNumber === 1) return <MapPinSearch {...props} />;
  if (stepNumber === 2) return <FileText {...props} />;
  return <SearchCheck {...props} />;
}

export function ProcessStep({ stepNumber, title, description, isLast = false }: ProcessStepProps) {
  return (
    <li className="surface-card group relative flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-hijau-border hover:shadow-[0_8px_24px_-10px_rgba(6,95,70,0.14)]">
      {/* Desktop Connector Arrow/Line to next step */}
      {!isLast ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-10 hidden h-[2px] w-8 bg-garis md:block"
        />
      ) : null}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hijau-border bg-hijau-muda transition-colors group-hover:bg-emerald-100">
            <StepIcon stepNumber={stepNumber} />
          </div>
          <span className="font-mono text-sm font-bold text-tiang tabular-nums">
            0{stepNumber}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-[-0.015em] text-aspal">{title}</h3>
          <p className="text-sm leading-relaxed text-batu sm:text-[15px]">{description}</p>
        </div>
      </div>
    </li>
  );
}
