import Image from "next/image";

interface CityEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Lambang Daerah Kota Bandar Lampung resmi (811×966 PNG transparan).
 * Proporsi, warna, dan detail asli dipertahankan tanpa modifikasi.
 * Sumber: Wikimedia / Wikipedia Bahasa Indonesia (Berkas:LOGO_KOTA_BANDAR_LAMPUNG_BARU.png).
 */
export function CityEmblem({ size = 32, className = "" }: CityEmblemProps) {
  const height = Math.round((size * 966) / 811);
  return (
    <Image
      src="/images/lambang-bandar-lampung.png"
      alt="Lambang Daerah Kota Bandar Lampung"
      width={size}
      height={height}
      priority={size >= 30}
      className={`shrink-0 object-contain select-none ${className}`.trim()}
    />
  );
}
