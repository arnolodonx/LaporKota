import Link from "next/link";
import { COPY } from "@/lib/copy";
import { OFFICIAL_CHANNELS } from "@/lib/official-channels";

export function CitizenFooter() {
  return (
    <footer className="mt-14 border-t border-garis bg-kertas md:mt-24">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-sm text-batu sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="max-w-[62ch]">
          {COPY.appName} — Prototipe akademik mata kuliah PPSI Universitas Teknokrat Indonesia untuk
          wilayah {COPY.cityLabel}. Tidak terhubung dengan instansi pemerintah.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {OFFICIAL_CHANNELS.map((channel) => (
            <a
              key={channel.url}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium text-hijau-rambu underline underline-offset-4"
            >
              {channel.name.split(" (")[0]}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex min-h-[44px] items-center font-medium text-batu underline underline-offset-4 hover:text-aspal"
          >
            Masuk admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
