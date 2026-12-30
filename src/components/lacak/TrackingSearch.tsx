"use client";

import { Loader2, Search, X } from "lucide-react";
import { forwardRef, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { COPY } from "@/lib/copy";
import { formatTrackingCodeInput } from "@/lib/tracking-code";

interface TrackingSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isSearching: boolean;
  validationError?: string | null;
}

export const TrackingSearch = forwardRef<HTMLInputElement, TrackingSearchProps>(
  function TrackingSearch({ value, onChange, onSubmit, isSearching, validationError }, ref) {
    return (
      <section className="surface-elevated p-5 sm:p-6">
        <form onSubmit={onSubmit} noValidate className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="track-code-input"
              className="block text-sm font-semibold text-aspal"
            >
              {COPY.track.inputLabel}
            </label>
            <p id="track-code-hint" className="text-xs text-batu sm:text-[13px]">
              {COPY.track.inputHint}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                strokeWidth={2}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-tiang"
              />
              <input
                ref={ref}
                id="track-code-input"
                name="code"
                type="text"
                autoComplete="off"
                spellCheck={false}
                maxLength={17}
                placeholder={COPY.track.inputPlaceholder}
                aria-invalid={validationError ? true : undefined}
                aria-describedby={
                  validationError ? "track-code-hint track-code-error" : "track-code-hint"
                }
                value={value}
                onChange={(e) => onChange(formatTrackingCodeInput(e.target.value))}
                className={[
                  "min-h-[50px] w-full rounded-[8px] border bg-kertas pl-11 pr-10 font-mono text-base font-semibold uppercase tracking-[0.08em] text-aspal transition-colors",
                  "placeholder:font-mono placeholder:font-normal placeholder:tracking-[0.08em] placeholder:text-tiang",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau-rambu",
                  validationError ? "border-merah-rambu" : "border-border-input hover:border-tiang",
                ].join(" ")}
              />
              {value ? (
                <button
                  type="button"
                  onClick={() => onChange("")}
                  aria-label="Hapus kode pelacakan"
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[6px] text-tiang transition-colors hover:bg-permukaan hover:text-aspal cursor-pointer"
                >
                  <X size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSearching}
              className="shrink-0 sm:min-w-[172px]"
            >
              {isSearching ? (
                <>
                  <Loader2 size={18} strokeWidth={2} aria-hidden="true" className="animate-spin" />
                  <span>{COPY.track.searchingButton}</span>
                </>
              ) : (
                <>
                  <Search size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{COPY.track.submitButton}</span>
                </>
              )}
            </Button>
          </div>

          {validationError ? (
            <p id="track-code-error" role="alert" className="text-sm font-medium text-merah-rambu">
              {validationError}
            </p>
          ) : null}
        </form>
      </section>
    );
  }
);
