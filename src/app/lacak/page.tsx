import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { trackReportAction } from "@/app/actions/reports";
import { TrackReportView } from "@/components/lacak/TrackReportView";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Lacak Laporan — LaporKota",
  description: "Pantau status dan riwayat tindak lanjut laporan menggunakan kode pelacakan.",
};

interface LacakPageProps {
  searchParams: Promise<{ kode?: string }>;
}

export default async function LacakPage({ searchParams }: LacakPageProps) {
  const params = await searchParams;
  const initialCode = typeof params.kode === "string" ? params.kode : "";

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <CitizenHeader currentPath="/lacak" />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 py-8 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="space-y-8">
          <div className="space-y-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-batu">
              <Link
                href="/"
                className="font-medium text-batu transition-colors hover:text-hijau-rambu"
              >
                {COPY.nav.home}
              </Link>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" className="text-tiang" />
              <span className="font-semibold text-hijau-rambu">{COPY.nav.track}</span>
            </nav>

            <div className="max-w-[680px] space-y-2">
              <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-aspal">
                {COPY.track.pageTitle}
              </h1>
              <p className="text-[15px] leading-relaxed text-batu sm:text-base">
                {COPY.track.subtitle}
              </p>
            </div>
          </div>

          <TrackReportView action={trackReportAction} initialCode={initialCode} />
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
