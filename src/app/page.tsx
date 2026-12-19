import Link from "next/link";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";
import { getButtonClasses } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { TrackingSign } from "@/components/ui/TrackingSign";
import { CATEGORY_EXAMPLES, CATEGORY_LABELS, REPORT_CATEGORIES } from "@/lib/constants";
import { COPY } from "@/lib/copy";
import { OFFICIAL_CHANNELS } from "@/lib/official-channels";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <CitizenHeader currentPath="/" />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1120px] flex-1 px-5 pt-10 sm:px-6 md:pt-16"
      >
        {/* Hero tanpa kartu pembungkus; rambu jalan bertiang & garis marka putus-putus */}
        <section
          aria-labelledby="hero-title"
          className="border-b-[3px] border-dashed border-kuning-marka pb-10 md:pb-14"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-5">
              <h1
                id="hero-title"
                className="max-w-[16ch] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.15] tracking-[-0.01em] text-aspal"
              >
                {COPY.home.heroTitle}
              </h1>
              <p className="max-w-[62ch] text-batu">{COPY.home.heroDescription}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/lapor" className={getButtonClasses("primary")}>
                  {COPY.home.primaryAction}
                </Link>
                <Link href="/lacak" className={getButtonClasses("secondary")}>
                  {COPY.home.secondaryAction}
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[290px] lg:mx-0 lg:justify-self-end">
              <TrackingSign
                label={COPY.home.sampleCodeLabel}
                code={COPY.home.sampleCodeValue}
                size="sm"
                variant="mounted"
              />
            </div>
          </div>
        </section>

        {/* Cara kerja: rute horizontal (desktop) / vertikal (mobile) dihubungkan garis kuning marka */}
        <section aria-labelledby="how-it-works-title" className="mt-14 md:mt-24">
          <h2 id="how-it-works-title" className="text-[1.563rem] font-bold text-aspal">
            {COPY.home.howItWorksTitle}
          </h2>

          <div className="relative mt-8">
            {/* Garis rute penghubung kuning marka */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-5 top-5 w-0 border-l-2 border-dashed border-kuning-marka md:bottom-auto md:left-5 md:right-1/6 md:top-5 md:h-0 md:w-auto md:border-l-0 md:border-t-2"
            />

            <ol className="relative grid gap-8 md:grid-cols-3 md:gap-8">
              {COPY.home.steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="relative flex items-start gap-4 md:flex-col md:gap-3"
                >
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-hijau-rambu bg-kertas text-base font-bold text-hijau-rambu tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-aspal">{step.title}</h3>
                    <p className="max-w-[62ch] text-batu">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Kategori laporan: daftar dua kolom dipisah garis tipis, ikon 24px, tanpa kartu */}
        <section
          aria-labelledby="categories-title"
          className="mt-14 border-t border-garis pt-10 md:mt-24 md:pt-14"
        >
          <h2 id="categories-title" className="text-[1.563rem] font-bold text-aspal">
            {COPY.home.categoriesTitle}
          </h2>

          <ul className="mt-6 divide-y divide-garis border-y border-garis md:grid md:grid-cols-2 md:divide-y-0">
            {REPORT_CATEGORIES.map((category, index) => (
              <li
                key={category}
                className={[
                  "flex items-start gap-4 py-5 md:px-6",
                  index < 2 ? "md:border-b md:border-garis" : "",
                  index % 2 === 0 ? "md:border-r md:border-garis md:pl-0" : "md:pr-0",
                ].join(" ")}
              >
                <div className="mt-0.5 shrink-0">
                  <CategoryIcon category={category} size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-aspal">
                    {CATEGORY_LABELS[category]}
                  </h3>
                  <p className="text-sm text-batu">{CATEGORY_EXAMPLES[category]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Keterangan prototipe: satu blok garis kiri 3px aspal dan latar putih */}
        <section
          aria-labelledby="prototype-info-title"
          className="mt-14 border-l-[3px] border-aspal bg-kertas p-6 sm:p-7 md:mt-24"
        >
          <h2 id="prototype-info-title" className="text-lg font-bold text-aspal">
            {COPY.home.prototypeTitle}
          </h2>
          <p className="mt-2 max-w-[62ch] text-batu">{COPY.home.prototypeBody}</p>
          <ul className="mt-4 space-y-2">
            {OFFICIAL_CHANNELS.map((channel) => (
              <li key={channel.url} className="text-sm">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-semibold text-hijau-rambu underline underline-offset-4"
                >
                  {channel.name}
                </a>
                <span className="block text-batu sm:ml-2 sm:inline">— {channel.description}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <CitizenFooter />
    </div>
  );
}
