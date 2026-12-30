import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { submitReportAction } from "@/app/actions/reports";
import { ReportForm } from "@/components/lapor/ReportForm";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";
import { REPORT_CATEGORIES, type ReportCategory } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Buat Laporan — LaporKota",
  description: "Kirim laporan kerusakan fasilitas publik di Bandar Lampung.",
};

interface LaporPageProps {
  searchParams: Promise<{ kategori?: string }>;
}

export default async function LaporPage({ searchParams }: LaporPageProps) {
  const params = await searchParams;
  const rawCategory = params.kategori?.toUpperCase() ?? "";
  const initialCategory = REPORT_CATEGORIES.includes(rawCategory as ReportCategory)
    ? (rawCategory as ReportCategory)
    : "";

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <CitizenHeader currentPath="/lapor" />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 py-8 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="space-y-8">
          {/* Page Header with Breadcrumb */}
          <div className="space-y-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-batu">
              <Link
                href="/"
                className="font-medium text-batu transition-colors hover:text-hijau-rambu"
              >
                {COPY.reportForm.backHome}
              </Link>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" className="text-tiang" />
              <span className="font-semibold text-hijau-rambu">{COPY.nav.report}</span>
            </nav>

            <div className="max-w-[680px] space-y-2">
              <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-aspal">
                {COPY.reportForm.pageTitle}
              </h1>
              <p className="text-[15px] leading-relaxed text-batu sm:text-base">
                {COPY.reportForm.pageSubtitle}
              </p>
            </div>
          </div>

          <ReportForm action={submitReportAction} initialCategory={initialCategory} />
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
