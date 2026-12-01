interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  id?: string;
}

/**
 * Consistent editorial section header with monospace index number,
 * italicized Bebas Neue display title, and optional subtitle.
 */
export function SectionHeading({
  number,
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12 max-md:mb-8">
      <div className="flex items-center gap-3 mb-2">
        <span className="inline-block bg-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold tracking-widest text-white">
          {number}
        </span>
        <div className="h-[2px] w-12 bg-[#E60039]" aria-hidden="true" />
      </div>
      <h2
        id={id}
        className="font-display italic text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-wide text-[#111111] uppercase ink-title-shadow"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-[65ch] text-base sm:text-lg text-[#3A3A3A]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
