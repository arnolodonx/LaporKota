import { ArrowRight, ArrowUpRight, ChevronRight, FileCheck2, Info, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";
import { getButtonClasses } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CATEGORY_EXAMPLES, CATEGORY_LABELS, REPORT_CATEGORIES } from "@/lib/constants";
import { OFFICIAL_CHANNELS } from "@/lib/official-channels";
import { REPORT_STATUSES } from "@/lib/status";

export const metadata: Metadata = {
  title: "Informasi Layanan",
  description:
    "Panduan lengkap cara menyampaikan laporan fasilitas publik, cakupan kategori, persyaratan bukti, dan penjelasan status di LaporKota.",
};

const STATUS_DESCRIPTIONS = {
  MENUNGGU: "Laporan berhasil diterima sistem dan masuk dalam antrean peninjauan awal.",
  DITINJAU: "Pengelola memeriksa kelengkapan kategori, lokasi, koordinat, dan foto bukti.",
  DIPROSES: "Laporan sedang berada dalam tahap pencatatan/penanganan tindak lanjut.",
  SELESAI: "Penanganan telah selesai dicatat disertai ringkasan hasil yang dapat dilihat publik.",
  DITOLAK: "Laporan tidak dapat ditindaklanjuti lebih lanjut disertai alasan yang transparan.",
} as const;

export default function InformasiLayananPage() {
  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <CitizenHeader currentPath="/informasi" />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 py-8 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="space-y-10">
          {/* Header */}
          <div className="space-y-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-batu">
              <Link href="/" className="font-medium transition-colors hover:text-hijau-rambu">
                Beranda
              </Link>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" className="text-tiang" />
              <span className="font-semibold text-hijau-rambu">Informasi Layanan</span>
            </nav>

            <div className="max-w-[70ch] space-y-2">
              <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-aspal">
                Informasi Layanan LaporKota
              </h1>
              <p className="text-[15px] leading-relaxed text-batu sm:text-base">
                Panduan singkat mengenai cakupan pelaporan fasilitas publik di Bandar Lampung,
                persyaratan informasi, bukti foto, serta arti setiap status tindak lanjut.
              </p>
            </div>
          </div>

          {/* Grid Highlights */}
          <section className="grid gap-5 md:grid-cols-3">
            <div className="surface-card space-y-2.5 p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-hijau-border bg-hijau-muda text-hijau-rambu">
                <FileCheck2 size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h2 className="text-base font-bold text-aspal">Informasi yang Diperlukan</h2>
              <p className="text-sm leading-relaxed text-batu">
                Kategori masalah, judul ringkas (min. 5 karakter), deskripsi kondisi (min. 20
                karakter), kecamatan, serta detail patokan lokasi.
              </p>
            </div>
            <div className="surface-card space-y-2.5 p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-hijau-border bg-hijau-muda text-hijau-rambu">
                <MapPin size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h2 className="text-base font-bold text-aspal">Titik Koordinat Opsional</h2>
              <p className="text-sm leading-relaxed text-batu">
                Pelapor dapat menandai titik lokasi langsung pada peta interaktif atau menggunakan
                GPS perangkat agar lokasi kerusakan mudah diverifikasi.
              </p>
            </div>
            <div className="surface-card space-y-2.5 p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-hijau-border bg-hijau-muda text-hijau-rambu">
                <ShieldCheck size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h2 className="text-base font-bold text-aspal">Bukti Foto &amp; Privasi</h2>
              <p className="text-sm leading-relaxed text-batu">
                Format JPEG, PNG, atau WebP maksimal 2 MB. Sistem menghapus metadata EXIF foto
                secara otomatis. Hindari memotret wajah warga atau plat nomor.
              </p>
            </div>
          </section>

          {/* Kategori */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-[-0.015em] text-aspal">
              Cakupan Kategori Pengaduan
            </h2>
            <p className="mt-1 text-sm text-batu">
              Empat kategori fasilitas publik yang dapat dilaporkan melalui LaporKota.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {REPORT_CATEGORIES.map((category) => (
                <div
                  key={category}
                  className="flex items-start gap-3.5 rounded-[10px] border border-garis bg-permukaan/60 p-4"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-hijau-border bg-white text-hijau-rambu">
                    <CategoryIcon category={category} size={20} className="currentColor" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-[15px] font-semibold text-aspal">
                      {CATEGORY_LABELS[category]}
                    </h3>
                    <p className="text-sm text-batu">{CATEGORY_EXAMPLES[category]}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Penjelasan Status */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-[-0.015em] text-aspal">
              Arti Status Laporan
            </h2>
            <p className="mt-1 text-sm text-batu">
              Setiap laporan mengikuti alur peninjauan berurutan yang tercatat pada riwayat
              pelacakan.
            </p>
            <ul className="mt-6 divide-y divide-garis border-y border-garis">
              {REPORT_STATUSES.map((status) => (
                <li
                  key={status}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="w-60 shrink-0">
                    <StatusBadge status={status} size="md" />
                  </div>
                  <p className="text-sm leading-relaxed text-batu">
                    {STATUS_DESCRIPTIONS[status]}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Prototype Notice & Official Channels */}
          <section className="rounded-[12px] border border-kuning-border bg-kuning-muda/70 p-6 sm:p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <Info
                size={22}
                strokeWidth={2}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-amber-700"
              />
              <div className="space-y-3">
                <h2 className="text-base font-bold text-amber-950">
                  Status Prototipe Akademik &amp; Kanal Resmi
                </h2>
                <p className="max-w-[74ch] text-sm leading-relaxed text-amber-950/90">
                  LaporKota merupakan <strong>Prototipe Sistem Informasi Pengaduan Fasilitas Publik
                  — Proyek Akademik</strong> (mata kuliah PPSI) dan tidak berafiliasi maupun
                  terhubung langsung dengan Pemerintah Kota Bandar Lampung. Untuk pengaduan resmi,
                  silakan gunakan kanal berikut:
                </p>
                <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
                  {OFFICIAL_CHANNELS.map((channel) => (
                    <li key={channel.url} className="text-sm">
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-hijau-rambu underline underline-offset-4 hover:text-hijau-rambu-hover"
                      >
                        <span>{channel.name}</span>
                        <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link href="/lapor" className={getButtonClasses("primary", "", "lg")}>
              <span>Buat Laporan</span>
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="/privasi" className={getButtonClasses("secondary", "", "lg")}>
              Baca Kebijakan Privasi
            </Link>
          </div>
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
