interface TrackingSignProps {
  label: string;
  code: string;
  size?: "sm" | "lg";
  animateIn?: boolean;
}

/**
 * Elemen khas LaporKota: tampilan kode pelacakan bergaya papan penanda kota
 * berwarna deep emerald dengan border dalam halus dan tipografi Overpass Mono.
 */
export function TrackingSign({ label, code, size = "lg", animateIn = false }: TrackingSignProps) {
  const isLarge = size === "lg";

  return (
    <div
      className={[
        "relative w-full overflow-hidden rounded-[16px] bg-hijau-rambu text-white",
        "shadow-[0_14px_32px_-10px_rgba(6,95,70,0.38)]",
        animateIn ? "animate-sign-reveal" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/[0.05]"
      />

      <div className={isLarge ? "p-3.5 sm:p-4" : "p-2.5"}>
        <div
          className={[
            "relative rounded-[12px] border border-white/25 bg-white/[0.04] text-center",
            isLarge ? "px-4 py-7 sm:px-6 sm:py-8" : "px-4 py-4",
          ].join(" ")}
        >
          <p
            className={
              isLarge
                ? "text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100"
                : "text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-100"
            }
          >
            {label}
          </p>
          <p
            data-testid="tracking-code-value"
            className={[
              "mt-2.5 font-mono font-bold text-white select-all tabular-nums",
              isLarge
                ? "text-[clamp(1.25rem,3.2vw,1.9rem)] tracking-[0.1em] sm:tracking-[0.14em]"
                : "text-base tracking-[0.1em] sm:text-lg",
            ].join(" ")}
          >
            {code}
          </p>
        </div>
      </div>
    </div>
  );
}
