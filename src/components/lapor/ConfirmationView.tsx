"use client";

import { AlertTriangle, Check, CheckCircle2, Copy, Download, Home, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, getButtonClasses } from "@/components/ui/Button";
import { TrackingSign } from "@/components/ui/TrackingSign";
import { COPY } from "@/lib/copy";

interface ConfirmationViewProps {
  trackingCode: string;
}

export function ConfirmationView({ trackingCode }: ConfirmationViewProps) {
  const [copied, setCopied] = useState(false);
  const [hasSavedCode, setHasSavedCode] = useState(false);

  useEffect(() => {
    if (hasSavedCode) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasSavedCode]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(trackingCode);
      setCopied(true);
      setHasSavedCode(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Tetap biarkan kode dapat dipilih secara manual bila clipboard tidak tersedia
    }
  }

  function handleDownload() {
    const content = [
      "LaporKota — Kode Pelacakan Laporan",
      "==================================",
      `Kode Pelacakan : ${trackingCode}`,
      "",
      "Simpan kode ini untuk memantau status laporan Anda di halaman Lacak Laporan.",
      COPY.confirmation.prototypeReminder,
      "",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kode-${trackingCode}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setHasSavedCode(true);
  }

  return (
    <section
      aria-labelledby="confirmation-heading"
      className="surface-elevated mx-auto max-w-[660px] space-y-6 p-6 sm:p-9 animate-fade-up"
    >
      {/* Success Header */}
      <div className="flex flex-col items-center text-center space-y-3">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={28} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <h2 id="confirmation-heading" className="text-2xl font-bold tracking-[-0.02em] text-aspal">
            {COPY.confirmation.title}
          </h2>
          <p className="mx-auto max-w-[46ch] text-sm text-batu sm:text-[15px]">
            {COPY.confirmation.subtitle}
          </p>
        </div>
      </div>

      {/* Centerpiece Tracking Code Sign */}
      <TrackingSign label={COPY.confirmation.signLabel} code={trackingCode} size="lg" animateIn />

      {/* Copy & Download Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button type="button" variant="primary" size="lg" onClick={handleCopy}>
          {copied ? (
            <>
              <Check size={18} strokeWidth={2.5} aria-hidden="true" />
              <span>{COPY.confirmation.copiedButton}</span>
            </>
          ) : (
            <>
              <Copy size={18} strokeWidth={2} aria-hidden="true" />
              <span>{COPY.confirmation.copyButton}</span>
            </>
          )}
        </Button>

        <Button type="button" variant="secondary" size="lg" onClick={handleDownload}>
          <Download size={18} strokeWidth={2} aria-hidden="true" />
          <span>{COPY.confirmation.downloadButton}</span>
        </Button>
      </div>

      {/* One-time warning */}
      <div className="flex items-start gap-3 rounded-[10px] border border-kuning-border bg-kuning-muda p-4 text-amber-950">
        <AlertTriangle
          size={19}
          strokeWidth={2}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-amber-700"
        />
        <p className="text-sm font-medium leading-relaxed">{COPY.confirmation.warning}</p>
      </div>

      {/* Footer Actions */}
      <div className="space-y-4 border-t border-garis pt-5">
        <p className="text-center text-xs text-batu">{COPY.confirmation.prototypeReminder}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href={`/lacak?kode=${encodeURIComponent(trackingCode)}`}
            className={getButtonClasses("secondary", "", "md")}
          >
            <Search size={16} strokeWidth={2} aria-hidden="true" />
            <span>{COPY.confirmation.trackNow}</span>
          </Link>
          <Link href="/" className={getButtonClasses("ghost", "", "md")}>
            <Home size={16} strokeWidth={2} aria-hidden="true" />
            <span>{COPY.confirmation.backHome}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
