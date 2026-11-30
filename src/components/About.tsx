import { aboutData } from "@/data/portfolio";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function About() {
  const { sectionNumber, sectionTitle, badge, headline, paragraphs, highlights } =
    aboutData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number={sectionNumber}
          title={sectionTitle}
          id="about-heading"
        />

        <MangaPanel className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Editorial Copy */}
            <div className="p-6 sm:p-8 lg:p-10 lg:col-span-8">
              <div className="mb-5">
                <SkewBadge tone="crimson">{badge}</SkewBadge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold leading-snug text-[#111111] max-w-[42ch]">
                {headline}
              </h3>

              <div className="mt-5 space-y-4">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#3A3A3A]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Structured Summary Column */}
            <div className="bg-[#EFECE4] bg-speedlines border-t-2 lg:border-t-0 lg:border-l-2 border-[#111111] p-6 sm:p-8 lg:col-span-4 flex flex-col justify-between gap-5">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
                ACADEMIC &amp; STACK SUMMARY
              </div>

              <dl className="space-y-4">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-2 border-[#111111] bg-white bg-halftone p-3.5 shadow-[4px_4px_0_#111111]"
                  >
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#68665E]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm sm:text-base font-bold text-[#111111]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </MangaPanel>
      </div>
    </section>
  );
}
