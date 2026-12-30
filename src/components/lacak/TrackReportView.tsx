"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { TrackReportResult } from "@/app/actions/reports";
import { ReportSummary } from "@/components/lacak/ReportSummary";
import { StatusGuide } from "@/components/lacak/StatusGuide";
import { TrackingSearch } from "@/components/lacak/TrackingSearch";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Timeline } from "@/components/ui/Timeline";
import { COPY } from "@/lib/copy";
import { formatTrackingCodeInput } from "@/lib/tracking-code";

interface TrackReportViewProps {
  action: (formData: FormData) => Promise<TrackReportResult>;
  initialCode?: string;
}

export function TrackReportView({ action, initialCode = "" }: TrackReportViewProps) {
  const formattedInitial = initialCode ? formatTrackingCodeInput(initialCode) : "";
  const [codeInput, setCodeInput] = useState(formattedInitial);
  const [searchedCode, setSearchedCode] = useState(formattedInitial);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackReportResult>({ status: "idle" });
  const [isSearching, setIsSearching] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const didAutoSearchRef = useRef(false);

  const executeSearch = useCallback(
    async (rawCode: string) => {
      const trimmed = rawCode.trim();
      if (!trimmed) {
        setValidationError("Masukkan kode pelacakan terlebih dahulu.");
        inputRef.current?.focus();
        return;
      }

      const compact = trimmed.replace(/[^A-Za-z0-9]/g, "");
      if (compact.length < 14) {
        setValidationError(COPY.track.invalidFormatError);
        inputRef.current?.focus();
        return;
      }

      setValidationError(null);
      setIsSearching(true);
      setSearchedCode(formatTrackingCodeInput(trimmed));

      try {
        const payload = new FormData();
        payload.set("code", trimmed);
        const response = await action(payload);
        setResult(response);
      } catch {
        setResult({
          status: "error",
          error: COPY.track.systemError,
        });
      } finally {
        setIsSearching(false);
      }
    },
    [action]
  );

  // Auto-search if navigated from ConfirmationView with ?kode=...
  useEffect(() => {
    if (didAutoSearchRef.current || !formattedInitial) return;
    didAutoSearchRef.current = true;
    const timer = window.setTimeout(() => {
      void executeSearch(formattedInitial);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [formattedInitial, executeSearch]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSearching) return;
    void executeSearch(codeInput);
  }

  function handleRetry() {
    setResult({ status: "idle" });
    setValidationError(null);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });
  }

  return (
    <div className="space-y-8">
      <TrackingSearch
        ref={inputRef}
        value={codeInput}
        onChange={(next) => {
          setCodeInput(next);
          if (validationError) setValidationError(null);
        }}
        onSubmit={handleSubmit}
        isSearching={isSearching}
        validationError={validationError}
      />

      {/* Loading Skeleton */}
      {isSearching ? (
        <div
          aria-label="Memuat hasil pelacakan"
          className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="surface-card space-y-4 p-6">
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-36" />
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
          <div className="surface-card space-y-5 p-6">
            <Skeleton className="h-6 w-48" />
            <div className="space-y-4">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          </div>
        </div>
      ) : null}

      {/* Not Found / Error Empty State */}
      {!isSearching && (result.status === "not_found" || result.status === "error") ? (
        <section
          role="alert"
          className="surface-card mx-auto max-w-[600px] p-8 text-center animate-fade-up"
        >
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-garis bg-permukaan text-batu">
            <SearchX size={26} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-aspal">
            {result.status === "not_found"
              ? COPY.track.notFoundTitle
              : "Terjadi Gangguan Sistem"}
          </h2>
          <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-batu sm:text-[15px]">
            {result.error}
          </p>
          <div className="mt-6 flex justify-center">
            <Button type="button" variant="secondary" onClick={handleRetry}>
              <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
              <span>Coba Kembali</span>
            </Button>
          </div>
        </section>
      ) : null}

      {/* Found Result: Two-Column Summary + Vertical Timeline */}
      {!isSearching && result.status === "found" ? (
        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] animate-fade-up">
          <ReportSummary report={result.report} trackingCode={searchedCode} />

          <section
            aria-labelledby="tracking-timeline-heading"
            className="surface-card p-5 sm:p-6"
          >
            <h2
              id="tracking-timeline-heading"
              className="mb-6 border-b border-garis pb-4 text-lg font-bold tracking-[-0.015em] text-aspal"
            >
              {COPY.track.historyTitle}
            </h2>
            <Timeline items={result.report.history} currentStatus={result.report.status} />
          </section>
        </div>
      ) : null}

      {/* Always-helpful Status Guide */}
      <StatusGuide />
    </div>
  );
}
