import { aboutData } from "@/data/portfolio";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function About() {
  const { sectionNumber, sectionTitle, badge, headline, paragraphs } =
    aboutData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 md:py-24 max-md:py-14 max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number={sectionNumber}
          title={sectionTitle}
          id="about-heading"
        />

        <MangaPanel className="p-6 sm:p-8 lg:p-10 max-md:p-5!">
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
                className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#3A3A3A] max-md:text-base! max-md:leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </MangaPanel>
      </div>
    </section>
  );
}
