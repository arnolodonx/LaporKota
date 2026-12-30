import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Construction,
  Droplets,
  Lightbulb,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { getButtonClasses } from "@/components/ui/Button";
import { COPY } from "@/lib/copy";

function CivicCityIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[490px] lg:ml-auto lg:mr-0">
      {/* Main Map Card Container */}
      <div className="surface-elevated relative overflow-hidden p-4 sm:p-5">
        {/* Top subtle bar */}
        <div className="mb-3 flex items-center justify-between border-b border-garis pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-aspal">Peta Wilayah Layanan</span>
          </div>
          <span className="rounded-full bg-permukaan px-2.5 py-0.5 text-[11px] font-medium text-batu">
            Bandar Lampung
          </span>
        </div>

        {/* Minimalist Vector City Map */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-garis bg-[#F1F5F3]">
          <svg
            viewBox="0 0 440 330"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Ilustrasi peta wilayah kota Bandar Lampung dengan penanda kategori fasilitas publik"
            role="img"
          >
            {/* Subtle Park / Green Zones */}
            <rect x="20" y="20" width="96" height="72" rx="10" fill="#DCEFE6" />
            <rect x="308" y="186" width="112" height="122" rx="12" fill="#DCEFE6" />
            <rect x="148" y="220" width="76" height="58" rx="8" fill="#E3F2EC" />

            {/* City Block Footprints */}
            <rect x="136" y="24" width="68" height="44" rx="5" fill="#E6ECE9" />
            <rect x="218" y="24" width="72" height="44" rx="5" fill="#E6ECE9" />
            <rect x="308" y="24" width="108" height="54" rx="5" fill="#E6ECE9" />

            <rect x="24" y="114" width="54" height="56" rx="5" fill="#E6ECE9" />
            <rect x="92" y="114" width="44" height="56" rx="5" fill="#E6ECE9" />
            <rect x="166" y="96" width="62" height="62" rx="5" fill="#E6ECE9" />
            <rect x="242" y="96" width="48" height="62" rx="5" fill="#E6ECE9" />
            <rect x="314" y="102" width="102" height="56" rx="5" fill="#E6ECE9" />

            <rect x="24" y="198" width="92" height="48" rx="5" fill="#E6ECE9" />
            <rect x="24" y="262" width="92" height="44" rx="5" fill="#E6ECE9" />
            <rect x="242" y="198" width="48" height="84" rx="5" fill="#E6ECE9" />

            {/* Main Arterial Roads */}
            <path
              d="M-10 82 H450"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M-10 180 H450"
              stroke="#FFFFFF"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M150 -10 V340"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M298 -10 V340"
              stroke="#FFFFFF"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Secondary Streets */}
            <path d="M-10 250 H298" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M234 82 V340" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M84 82 V180" stroke="#FFFFFF" strokeWidth="6" />

            {/* Dashed Centerline on main avenue */}
            <path
              d="M0 180 H440"
              stroke="#CBD5D0"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M298 0 V330"
              stroke="#CBD5D0"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            {/* Subtle route line connecting markers */}
            <path
              d="M108 180 C150 180, 150 82, 234 82 C298 82, 298 140, 298 180"
              stroke="#065F46"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />

            {/* Pulse ring on primary marker */}
            <circle
              cx="150"
              cy="180"
              r="18"
              fill="#065F46"
              fillOpacity="0.16"
              className="animate-pulse-ring"
              style={{ transformOrigin: "150px 180px" }}
            />

            {/* Marker 1: Jalan & Trotoar (Emerald) */}
            <g transform="translate(150, 180)">
              <circle r="14" fill="#065F46" stroke="#FFFFFF" strokeWidth="3" />
              <circle r="4.5" fill="#FFFFFF" />
            </g>

            {/* Marker 2: Lampu Jalan (Amber) */}
            <g transform="translate(234, 82)">
              <circle r="12" fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle r="4" fill="#FFFFFF" />
            </g>

            {/* Marker 3: Drainase (Sky Blue) */}
            <g transform="translate(298, 224)">
              <circle r="12" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle r="4" fill="#FFFFFF" />
            </g>

            {/* Marker 4: Fasilitas Umum (Slate) */}
            <g transform="translate(84, 108)">
              <circle r="11" fill="#475569" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle r="3.5" fill="#FFFFFF" />
            </g>
          </svg>

          {/* Floating Status Legend Chip — Top Left */}
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-[10px] border border-garis/90 bg-white/95 px-3 py-2 shadow-[0_6px_18px_-6px_rgba(20,28,31,0.14)] backdrop-blur-sm">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-amber-50 text-amber-600">
              <Lightbulb size={15} strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-aspal">Lampu Jalan</p>
              <p className="text-[10px] text-batu">Titik laporan terpantau</p>
            </div>
          </div>

          {/* Floating Status Card — Bottom Left */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-[10px] border border-garis/90 bg-white/95 px-3.5 py-2.5 shadow-[0_8px_22px_-8px_rgba(20,28,31,0.16)] backdrop-blur-sm sm:right-auto sm:min-w-[235px]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-hijau-muda text-hijau-rambu">
                <Construction size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-aspal">Jalan &amp; Trotoar</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-batu">
                  <MapPin size={11} strokeWidth={2} aria-hidden="true" />
                  <span>Jl. Z.A. Pagar Alam</span>
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 border border-emerald-200">
              Terpantau
            </span>
          </div>
        </div>

        {/* Category Pills Strip below map */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-batu">
          <span className="inline-flex items-center gap-1.5">
            <Construction size={13} strokeWidth={2} className="text-hijau-rambu" aria-hidden="true" />
            Jalan
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lightbulb size={13} strokeWidth={2} className="text-amber-600" aria-hidden="true" />
            Penerangan
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Droplets size={13} strokeWidth={2} className="text-sky-600" aria-hidden="true" />
            Drainase
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Building2 size={13} strokeWidth={2} className="text-slate-600" aria-hidden="true" />
            Fasilitas Umum
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-garis/80 bg-gradient-to-b from-white via-white to-permukaan"
    >
      {/* Very subtle background dot grid for architectural depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage: "radial-gradient(#cbd5d0 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-5 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Left Column: Copy + CTAs */}
          <div className="animate-fade-up space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-hijau-border bg-hijau-muda px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-hijau-segar" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-hijau-rambu">
                {COPY.home.eyebrow}
              </span>
            </div>

            <h1
              id="hero-title"
              className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-aspal"
            >
              {COPY.home.heroTitle}
            </h1>

            <p className="max-w-[54ch] text-base leading-relaxed text-batu sm:text-[17px]">
              {COPY.home.heroDescription}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/lapor" className={getButtonClasses("primary", "", "lg")}>
                <span>{COPY.home.primaryAction}</span>
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link href="/lacak" className={getButtonClasses("secondary", "", "lg")}>
                <Search size={18} strokeWidth={2} aria-hidden="true" />
                <span>{COPY.home.secondaryAction}</span>
              </Link>
            </div>

            {/* Trustworthy Supporting Info (no fabricated stats) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-garis/80 pt-5 text-[13px] font-medium text-batu">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-hijau-rambu"
                />
                <span>Tanpa perlu membuat akun</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-hijau-rambu"
                />
                <span>Kode pelacakan unik</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-hijau-rambu"
                />
                <span>20 kecamatan di {COPY.cityLabel}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Bespoke Civic City Map Visual */}
          <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
            <CivicCityIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
