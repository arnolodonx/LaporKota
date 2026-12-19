import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

export interface FieldInputProps {
  id: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
  className: string;
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (args: { inputProps: FieldInputProps }) => ReactNode;
}

export const CONTROL_BASE_CLASS =
  "w-full min-h-[48px] rounded-[6px] border bg-kertas px-3.5 py-2.5 text-base text-aspal placeholder:text-batu focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau-rambu";

export function Field({ id, label, hint, error, required = false, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const inputProps: FieldInputProps = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `${CONTROL_BASE_CLASS} ${error ? "border-merah-rambu" : "border-border-input"}`,
  };

  return (
    <div className="space-y-1.5">
      <div>
        <label htmlFor={id} className="block text-base font-semibold text-aspal">
          {label}
          {required ? (
            <span className="ml-1 text-merah-rambu" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {hint ? (
          <p id={hintId} className="mt-0.5 text-sm text-batu">
            {hint}
          </p>
        ) : null}
      </div>

      {children({ inputProps })}

      {error ? (
        <div className="flex items-start gap-1.5 text-sm font-medium text-merah-rambu">
          <AlertCircle
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <p id={errorId} role="alert">
            {error}
          </p>
        </div>
      ) : null}
    </div>
  );
}
