interface SectionHeadingProps {
  eyebrow: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  headline,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <p
        data-animate="eyebrow"
        className="flex items-center gap-3 text-[11px] sm:text-xs font-display tracking-[0.28em] text-[#B7A58A] uppercase"
      >
        <span className="inline-block w-8 h-px bg-[#B7A58A]/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        data-animate="headline"
        className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-[-0.03em] leading-[1.02] text-[#F0EEE9] max-w-4xl"
      >
        {headline}
      </h2>
      {description && (
        <p
          data-animate="fade-up"
          className="mt-6 text-base sm:text-lg leading-relaxed text-[#A3A3A3] max-w-2xl"
        >
          {description}
        </p>
      )}
    </div>
  );
}
