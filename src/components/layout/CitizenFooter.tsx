import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { COPY } from "@/lib/copy";
import { OFFICIAL_CHANNELS } from "@/lib/official-channels";

export function CitizenFooter() {
  return (
    <footer className="mt-16 border-t border-garis bg-kertas md:mt-24">
      <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1.2fr]">
          {/* Brand Column */}
          <div className="space-y-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-aspal no-underline"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="28" height="28" rx="8" fill="#065F46" />
                <path
                  d="M14 7.5C10.96 7.5 8.5 9.96 8.5 13C8.5 16.95 14 21 14 21C14 21 19.5 16.95 19.5 13C19.5 9.96 17.04 7.5 14 7.5Z"
                  fill="#FFFFFF"
                />
                <circle cx="14" cy="12.75" r="2.25" fill="#065F46" />
                <circle cx="14" cy="12.75" r="1" fill="#F59E0B" />
              </svg>
              <span>
                Lapor<span className="text-hijau-rambu">Kota</span>
              </span>
            </Link>
            <p className="max-w-[44ch] text-sm leading-relaxed text-batu">
              Platform pelaporan dan pemantauan fasilitas publik di wilayah {COPY.cityLabel}.
              Dikembangkan sebagai prototipe akademik mata kuliah Proyek Pengembangan Sistem
              Informasi (PPSI).
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-aspal">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center py-0.5 text-batu transition-colors hover:text-hijau-rambu"
                >
                  {COPY.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/lapor"
                  className="inline-flex items-center py-0.5 text-batu transition-colors hover:text-hijau-rambu"
                >
                  {COPY.nav.report}
                </Link>
              </li>
              <li>
                <Link
                  href="/lacak"
                  className="inline-flex items-center py-0.5 text-batu transition-colors hover:text-hijau-rambu"
                >
                  {COPY.nav.track}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center py-0.5 text-batu transition-colors hover:text-hijau-rambu"
                >
                  Masuk Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Channels Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-aspal">
              Kanal Pengaduan Resmi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {OFFICIAL_CHANNELS.map((channel) => (
                <li key={channel.url}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-medium text-hijau-rambu transition-colors hover:text-hijau-rambu-hover"
                  >
                    <span>{channel.name.split(" (")[0]}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <p className="mt-0.5 text-xs text-batu">{channel.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-garis pt-6 text-xs text-batu sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COPY.appName} — Prototipe Akademik PPSI Universitas
            Teknokrat Indonesia.
          </p>
          <p>Tidak berafiliasi atau terhubung langsung dengan instansi pemerintah.</p>
        </div>
      </div>
    </footer>
  );
}
