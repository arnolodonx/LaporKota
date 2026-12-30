interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={[
        "space-y-3",
        isCentered ? "mx-auto max-w-[640px] text-center" : "max-w-[640px]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-hijau-rambu">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.02em] text-aspal"
      >
        {title}
      </h2>
      {description ? <p className="text-[15px] leading-relaxed text-batu sm:text-base">{description}</p> : null}
    </div>
  );
}
