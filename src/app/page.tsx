import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import { CategoryCard } from "@/components/home/CategoryCard";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessStep } from "@/components/home/ProcessStep";
import { CitizenFooter } from "@/components/layout/CitizenFooter";
import { CitizenHeader } from "@/components/layout/CitizenHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REPORT_CATEGORIES } from "@/lib/constants";
import { COPY } from "@/lib/copy";
import { OFFICIAL_CHANNELS } from "@/lib/official-channels";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <CitizenHeader currentPath="/" />

      <main id="konten-utama" className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* How It Works Section */}
        <section
          aria-labelledby="how-it-works-title"
          className="mx-auto max-w-[1160px] px-5 pt-16 sm:px-6 md:pt-24 lg:px-8"
        >
          <SectionHeading
            id="how-it-works-title"
            eyebrow="Alur Pelaporan"
            title={COPY.home.howItWorksTitle}
            description={COPY.home.howItWorksSubtitle}
          />

          <ol className="mt-10 grid gap-5 md:grid-cols-3 md:gap-8">
            {COPY.home.steps.map((step, idx) => (
              <ProcessStep
                key={step.title}
                stepNumber={idx + 1}
                title={step.title}
                description={step.description}
                isLast={idx === COPY.home.steps.length - 1}
              />
            ))}
          </ol>
        </section>

        {/* Categories Section */}
        <section
          aria-labelledby="categories-title"
          className="mx-auto max-w-[1160px] px-5 pt-16 sm:px-6 md:pt-24 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              id="categories-title"
              eyebrow="Cakupan Layanan"
              title={COPY.home.categoriesTitle}
              description={COPY.home.categoriesSubtitle}
            />
            <Link
              href="/lapor"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-hijau-rambu hover:text-hijau-rambu-hover"
            >
              <span>Buat laporan baru</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT_CATEGORIES.map((category) => (
              <CategoryCard key={category} category={category} />
            ))}
          </div>
        </section>

        {/* CTA Banner Section */}
        <section
          aria-labelledby="cta-title"
          className="mx-auto max-w-[1160px] px-5 pt-16 sm:px-6 md:pt-24 lg:px-8"
        >
          <div className="relative overflow-hidden rounded-[16px] bg-hijau-rambu px-6 py-12 text-white shadow-[0_16px_36px_-14px_rgba(6,95,70,0.42)] sm:px-10 md:px-14 md:py-14">
            {/* Subtle geometric circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-emerald-400/[0.12]"
            />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[56ch] space-y-3">
                <h2
                  id="cta-title"
                  className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold tracking-[-0.02em] text-white"
                >
                  {COPY.home.ctaTitle}
                </h2>
                <p className="text-[15px] leading-relaxed text-emerald-50/90 sm:text-base">
                  {COPY.home.ctaDescription}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/lapor"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[8px] bg-white px-6 py-3 text-base font-semibold text-hijau-rambu shadow-sm transition-all duration-150 hover:bg-emerald-50 active:scale-[0.985]"
                >
                  <span>{COPY.home.ctaButton}</span>
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Prototype Academic Notice */}
        <section
          aria-labelledby="prototype-info-title"
          className="mx-auto max-w-[1160px] px-5 pt-12 sm:px-6 md:pt-16 lg:px-8"
        >
          <div className="surface-card p-6 sm:p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-kuning-border bg-kuning-muda text-amber-700">
                <Info size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 space-y-3">
                <div>
                  <h2 id="prototype-info-title" className="text-base font-bold text-aspal">
                    {COPY.home.prototypeTitle}
                  </h2>
                  <p className="mt-1 max-w-[72ch] text-sm leading-relaxed text-batu">
                    {COPY.home.prototypeBody}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:gap-6">
                  {OFFICIAL_CHANNELS.map((channel) => (
                    <li key={channel.url} className="text-sm">
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 font-semibold text-hijau-rambu transition-colors hover:text-hijau-rambu-hover"
                      >
                        <span>{channel.name}</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CitizenFooter />
    </div>
  );
}
