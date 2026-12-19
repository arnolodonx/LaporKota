interface TrackingSignProps {
  label: string;
  code: string;
  size?: "sm" | "lg";
  variant?: "panel" | "mounted";
  animateIn?: boolean;
}

/**
 * Elemen khas "rambu kota": papan hijau rambu berbingkai dalam putih 3px membulat,
 * teks Overpass Mono rata tengah dengan jarak huruf lebar.
 * Variant "mounted" menampilkan rambu bertiang abu (#8A9396) dengan dua klem kecil
 * serta label keterangan di bawah tiang (dipakai di hero Beranda).
 */
export function TrackingSign({
  label,
  code,
  size = "lg",
  variant = "panel",
  animateIn = false,
}: TrackingSignProps) {
  const isLarge = size === "lg";
  const isMounted = variant === "mounted";

  return (
    <div className={isMounted ? "flex flex-col items-center" : ""}>
      <div
        className={[
          "w-full overflow-hidden rounded-[14px] bg-hijau-rambu text-white",
          "shadow-[0_10px_24px_-6px_rgba(31,42,46,0.22)]",
          animateIn ? "animate-sign-reveal" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={isLarge ? "p-4 sm:p-5" : "p-3"}>
          <div
            className={[
              "rounded-[10px] border-[3px] border-white text-center",
              isLarge ? "px-4 py-6 sm:px-6 sm:py-7" : "px-4 py-4",
            ].join(" ")}
          >
            {!isMounted ? (
              <p
                className={
                  isLarge
                    ? "text-sm font-medium text-white/95"
                    : "text-xs font-medium text-white/95"
                }
              >
                {label}
              </p>
            ) : null}
            <p
              data-testid="tracking-code-value"
              className={[
                "font-mono font-bold text-white select-all",
                !isMounted ? "mt-2" : "",
                isLarge
                  ? "text-xl tracking-[0.12em] sm:text-2xl sm:tracking-[0.16em]"
                  : "text-base tracking-[0.12em] sm:text-lg",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {code}
            </p>
          </div>
        </div>
      </div>

      {isMounted ? (
        <>
          <div aria-hidden="true" className="relative flex flex-col items-center">
            <span className="mt-0.5 block h-2 w-6 rounded-[2px] border border-aspal/20 bg-tiang" />
            <span className="-mt-0.5 block h-[120px] w-3 bg-tiang" />
            <span className="absolute top-6 block h-2 w-6 rounded-[2px] border border-aspal/20 bg-tiang" />
            <span className="block h-2 w-12 rounded-t-[3px] bg-batu" />
          </div>
          <p className="mt-3 text-center text-sm font-medium text-batu">{label}</p>
        </>
      ) : null}
    </div>
  );
}
