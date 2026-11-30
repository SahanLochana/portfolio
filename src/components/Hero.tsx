import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, GraduationCap, Layers } from "lucide-react";
import portraitImage from "@/assets/portrait.jpg";
import { heroData } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function Hero() {
  const { eyebrow, badge, title, tagline, infoStrip, primaryCta, secondaryCta, profileCard } =
    heroData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Headline & Actions */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#68665E]">
                {eyebrow}
              </span>
              <span className="text-[#111111]" aria-hidden="true">
                /
              </span>
              <SkewBadge tone="gold">{badge}</SkewBadge>
            </div>

            <h1
              id="hero-heading"
              className="font-display italic text-6xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-[#111111] uppercase ink-title-shadow"
            >
              {title}
            </h1>

            <p className="mt-5 max-w-[65ch] text-lg sm:text-xl leading-relaxed text-[#3A3A3A]">
              {tagline}
            </p>

            {/* 2-Cell Info Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border-2 border-[#111111] bg-white shadow-[6px_6px_0_#111111]">
              {infoStrip.map((item, idx) => (
                <div
                  key={item.label}
                  className={`p-4 ${
                    idx === 0
                      ? "border-b-2 sm:border-b-0 sm:border-r-2 border-[#111111]"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#68665E]">
                    {idx === 0 ? (
                      <GraduationCap className="h-3.5 w-3.5 text-[#E60039]" aria-hidden="true" />
                    ) : (
                      <Layers className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#111111]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <InkButton href={primaryCta.href} variant="primary">
                <span>{primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </InkButton>
              <InkButton href={secondaryCta.href} variant="secondary">
                <span>{secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </InkButton>
            </div>
          </div>

          {/* Right Column — Structured Developer Profile Card */}
          <div className="lg:col-span-5">
            <MangaPanel className="bg-halftone overflow-hidden">
              {/* Top Profile Banner */}
              <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#111111] px-5 py-3 text-white">
                <span className="font-mono text-xs font-bold uppercase tracking-widest">
                  {profileCard.label}
                </span>
                <span className="font-mono text-xs font-bold text-[#D49200]">
                  {profileCard.location}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[#111111] bg-[#EFECE4] shadow-[4px_4px_0_#111111]">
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
