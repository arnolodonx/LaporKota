import { ChevronRight, Database, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Penjelasan pengelolaan data laporan, privasi pelapor, perlindungan kode pelacakan, dan keamanan foto bukti pada LaporKota.",
};

const PRIVACY_SECTIONS = [
  {
    icon: Database,
    title: "Data yang Dikumpulkan",
    body: "LaporKota hanya mengumpulkan informasi yang relevan untuk mengidentifikasi kerusakan fasilitas publik: kategori masalah, judul, deskripsi kondisi, wilayah kecamatan/kelurahan, detail patokan lokasi, tanggal kejadian opsional, titik koordinat opsional, dan foto bukti opsional. Layanan pelaporan tidak mewajibkan pembuatan akun atau pengumpulan NIK/nomor telepon.",
  },
  {
    icon: KeyRound,
    title: "Kode Pelacakan & Hash",
    body: "Setiap laporan menghasilkan kode pelacakan acak yang hanya ditampilkan satu kali saat pengiriman berhasil. Di sisi server dan database, sistem menyimpan nilai hash kriptografis dari kode tersebut sehingga kode asli tidak tersimpan dalam bentuk teks biasa dan tidak menggunakan ID database berurutan.",
  },
  {
    icon: EyeOff,
    title: "Pemisahan Data Publik & Internal",
    body: "Halaman pelacakan publik hanya menampilkan informasi laporan serta riwayat catatan tindak lanjut yang ditujukan untuk pelapor. Catatan internal pengelola disimpan secara terpisah dan tidak pernah dikirimkan ke antarmuka pelacakan publik.",
  },
  {
    icon: Lock,
    title: "Keamanan Foto Bukti",
    body: "Foto yang diunggah diverifikasi format aslinya (magic bytes JPEG, PNG, atau WebP), dibatasi maksimal 2 MB, dikonversi ke format WebP, dan seluruh metadata EXIF (seperti lokasi kamera atau informasi perangkat) dihapus secara otomatis sebelum disimpan. Akses foto menggunakan URL bertanda tangan berbatas waktu.",
  },
  {
    icon: ShieldCheck,
    title: "Keterangan Prototipe Akademik",
    body: "LaporKota adalah prototipe sistem informasi untuk keperluan akademik mata kuliah Proyek Pengembangan Sistem Informasi (PPSI). Jangan mengunggah informasi pribadi sensitif, data kependudukan, foto wajah, atau plat nomor kendaraan.",
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <CitizenHeader currentPath="/privasi" />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[920px] flex-1 px-5 py-8 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="space-y-8">
          <div className="space-y-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-batu">
              <Link href="/" className="font-medium transition-colors hover:text-hijau-rambu">
                Beranda
              </Link>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" className="text-tiang" />
              <span className="font-semibold text-hijau-rambu">Kebijakan Privasi</span>
            </nav>

            <div className="space-y-2">
              <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-aspal">
                Kebijakan Privasi
              </h1>
              <p className="text-[15px] leading-relaxed text-batu sm:text-base">
                Prinsip pengumpulan data minimal dan perlindungan informasi pengguna pada platform
                LaporKota Bandar Lampung.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {PRIVACY_SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <section key={section.title} className="surface-card p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-hijau-border bg-hijau-muda text-hijau-rambu">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <h2 className="text-lg font-bold tracking-[-0.015em] text-aspal">
                        {section.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-batu sm:text-[15px]">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
