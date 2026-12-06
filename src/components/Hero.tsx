import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import portraitImage from "@/assets/portrait.jpg";
import { heroData } from "@/data/portfolio";
import { RoleBadgeRotator } from "@/components/RoleBadgeRotator";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";

export function Hero() {
  const { eyebrow, badges, title, tagline, primaryCta, secondaryCta } =
    heroData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="py-12 sm:py-14 lg:py-16 max-md:pt-[calc(2.5rem+env(safe-area-inset-top))]! max-md:pb-8! max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 max-md:gap-5 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Headline & Actions */}
          <div className="lg:col-span-7 max-md:contents">
            <div className="max-md:order-1">
              <div className="mb-5 max-md:mb-3 flex flex-wrap max-md:flex-nowrap items-center gap-3 max-md:gap-2 max-[360px]:gap-1.5">
                <span className="shrink-0 font-mono text-xs max-sm:text-[11px] max-[360px]:text-[10px] font-bold uppercase tracking-[0.2em] max-sm:tracking-[0.12em] max-[360px]:tracking-wider text-[#68665E]">
                  {eyebrow}
                </span>
                <span
                  className="shrink-0 text-[#111111] max-sm:text-xs"
                  aria-hidden="true"
                >
                  /
                </span>
                <RoleBadgeRotator items={badges} />
              </div>

              <h1
                id="hero-heading"
                className="font-display italic text-6xl max-sm:text-[clamp(2.5rem,14vw,3.75rem)] sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-[#111111] uppercase ink-title-shadow"
              >
                {title}
              </h1>

              <p className="mt-5 max-md:mt-3 max-w-[65ch] text-lg sm:text-xl max-md:text-base! leading-relaxed text-[#3A3A3A]">
                {tagline}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 max-md:mt-0 max-md:order-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-md:flex-col! max-md:items-stretch!">
              <InkButton
                href={primaryCta.href}
                variant="primary"
                className="max-md:w-full max-md:min-h-12"
              >
                <span>{primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </InkButton>
              <InkButton
                href={secondaryCta.href}
                variant="secondary"
                className="max-md:w-full max-md:min-h-12"
              >
                <span>{secondaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </InkButton>
            </div>
          </div>

          {/* Right Column — Developer Portrait Card */}
          <div className="lg:col-span-5 max-md:order-2 max-md:mx-auto max-md:w-full max-md:max-w-[260px]">
            <MangaPanel className="bg-halftone overflow-hidden">
              <div className="p-5 sm:p-6 max-md:p-3.5!">
                <div className="relative aspect-4/5 w-full overflow-hidden border-2 border-[#111111] bg-[#EFECE4] shadow-ink-sm">
                  <Image
                    src={portraitImage}
                    alt="Portrait of Sahan Lochana"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </MangaPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
