import { Building2, Construction, Droplets, Lightbulb } from "lucide-react";
import type { ReportCategory } from "@/lib/constants";

interface CategoryIconProps {
  category: ReportCategory;
  size?: number;
  className?: string;
}

export function CategoryIcon({
  category,
  size = 20,
  className = "text-hijau-rambu",
}: CategoryIconProps) {
  const props = {
    size,
    strokeWidth: 1.75,
    "aria-hidden": true as const,
    className: `shrink-0 ${className}`,
  };

  switch (category) {
    case "JALAN_TROTOAR":
      return <Construction {...props} />;
    case "LAMPU_JALAN":
      return <Lightbulb {...props} />;
    case "DRAINASE":
      return <Droplets {...props} />;
    case "FASILITAS_UMUM":
      return <Building2 {...props} />;
  }
}
