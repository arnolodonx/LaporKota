import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { CATEGORY_EXAMPLES, CATEGORY_LABELS, type ReportCategory } from "@/lib/constants";

interface CategoryCardProps {
  category: ReportCategory;
}

const CATEGORY_ICON_BG: Record<ReportCategory, string> = {
  JALAN_TROTOAR: "bg-emerald-50 border-emerald-200/80 text-emerald-700",
  LAMPU_JALAN: "bg-amber-50 border-amber-200/80 text-amber-700",
  DRAINASE: "bg-sky-50 border-sky-200/80 text-sky-700",
  FASILITAS_UMUM: "bg-slate-100 border-slate-200 text-slate-700",
};

const CATEGORY_ICON_TEXT: Record<ReportCategory, string> = {
  JALAN_TROTOAR: "text-emerald-700",
  LAMPU_JALAN: "text-amber-700",
  DRAINASE: "text-sky-700",
  FASILITAS_UMUM: "text-slate-700",
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/lapor?kategori=${category}`}
      className="surface-card group flex flex-col justify-between p-6 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-hijau-border hover:shadow-[0_10px_24px_-12px_rgba(20,28,31,0.16)]"
    >
      <div className="space-y-4">
        <div
          className={[
            "inline-flex h-12 w-12 items-center justify-center rounded-[10px] border transition-transform duration-200 group-hover:scale-105",
            CATEGORY_ICON_BG[category],
          ].join(" ")}
        >
          <CategoryIcon category={category} size={22} className={CATEGORY_ICON_TEXT[category]} />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base font-semibold tracking-[-0.01em] text-aspal">
            {CATEGORY_LABELS[category]}
          </h3>
          <p className="text-sm leading-relaxed text-batu">{CATEGORY_EXAMPLES[category]}</p>
        </div>
      </div>

      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-hijau-rambu">
        <span>Laporkan kategori ini</span>
        <ArrowRight
          size={15}
          strokeWidth={2}
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
