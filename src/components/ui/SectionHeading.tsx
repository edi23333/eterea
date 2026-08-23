type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p
          className={`text-[0.7rem] uppercase tracking-[0.28em] ${
            light ? "text-sage-soft" : "text-sage"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-serif text-4xl leading-tight md:text-5xl ${eyebrow ? "mt-4" : ""} ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-5 block h-px w-14 ${align === "center" ? "mx-auto" : ""} ${
          light ? "bg-cream/25" : "bg-taupe/70"
        }`}
        aria-hidden="true"
      />
      {subtitle ? (
        <p
          className={`mt-5 text-base leading-8 md:text-lg ${
            light ? "text-cream/72" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
