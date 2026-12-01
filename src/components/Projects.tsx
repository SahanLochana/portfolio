"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Github,
} from "lucide-react";
import { projects, projectsData } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function Projects() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [startIndex, setStartIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, projects.length - visibleCount);
  const currentIndex = Math.min(startIndex, maxIndex);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));
  };

  const trackVars = {
    "--visible-cards": visibleCount,
  } as CSSProperties;

  const counterText =
    visibleCount === 1
      ? `${String(currentIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`
      : `${String(currentIndex + 1).padStart(2, "0")}–${String(
          Math.min(projects.length, currentIndex + visibleCount),
        ).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  const renderControls = (extraClassName: string) =>
    projects.length > 1 ? (
      <div className={`items-center gap-3 ${extraClassName}`}>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
          {counterText}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous projects"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next projects"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    ) : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-24 max-md:py-14 max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 max-md:gap-4 md:flex-row md:items-end md:justify-between">
          <div className="[&>div]:mb-0">
            <SectionHeading
              number={projectsData.sectionNumber}
              title={projectsData.sectionTitle}
              subtitle={projectsData.subtitle}
              id="projects-heading"
            />
          </div>

          {/* Desktop Carousel Controls */}
          {renderControls("hidden md:flex self-start md:self-auto")}
        </div>

        {/* Horizontal 3-Card Viewport */}
        <div className="mt-10 md:mt-12 max-md:mt-6">
          <div
            className="overflow-hidden touch-pan-y pt-1 pl-1 pr-2.5 pb-2.5 -mt-1 -ml-1 -mr-2.5 -mb-2.5"
            style={trackVars}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              if (!touch) return;
              touchStartRef.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={(e) => {
              if (!touchStartRef.current) return;
              const touch = e.changedTouches[0];
              if (!touch) {
                touchStartRef.current = null;
                return;
              }
              const deltaX = touch.clientX - touchStartRef.current.x;
              const deltaY = touch.clientY - touchStartRef.current.y;
              touchStartRef.current = null;

              if (
                Math.abs(deltaX) < 40 ||
                Math.abs(deltaX) <= Math.abs(deltaY)
              ) {
                return;
              }

              if (deltaX < 0) {
                handleNext();
              } else {
                handlePrev();
              }
            }}
          >
            <div
              className="flex items-stretch gap-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: `translateX(calc(-1 * ${currentIndex} * (100% + 1.5rem) / var(--visible-cards)))`,
              }}
            >
              {projects.map((project) => {
                const hasGithub = Boolean(project.githubUrl?.trim());
                const hasDemo = Boolean(project.demoUrl?.trim());

                return (
                  <div
                    key={project.number}
                    className="flex shrink-0 basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
                  >
                    <MangaPanel
                      interactive
                      className="flex w-full flex-col justify-between overflow-hidden"
                    >
                      <div>
                        {/* Card Header Strip */}
                        <div className="bg-speedlines flex items-center justify-between border-b-2 border-[#111111] bg-[#EFECE4] px-5 py-3.5">
                          <span className="font-mono text-lg font-extrabold tracking-tight text-[#111111]">
                            {project.number}
                          </span>
                          <SkewBadge
                            tone={
                              project.category === "MOBILE" ? "crimson" : "cyan"
                            }
                          >
                            {project.category}
                          </SkewBadge>
                        </div>

                        {/* Project Body */}
                        <div className="p-5 sm:p-6">
                          <h3 className="font-display italic text-3xl leading-none tracking-wide text-[#111111] uppercase">
                            {project.title}
                          </h3>

                          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3A3A3A]">
                            {project.description}
                          </p>

                          {/* Tech Stack Pills */}
                          <ul
                            aria-label={`${project.title} technology stack`}
                            className="mt-5 flex flex-wrap gap-2"
                          >
                            {project.stack.map((tech) => (
                              <li
                                key={tech}
                                className="border-2 border-[#111111] bg-[#F6F4EE] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action Links Footer */}
                      <div className="border-t-2 border-[#111111] bg-white bg-halftone px-5 py-4 sm:px-6 flex flex-wrap items-center gap-3 max-md:grid max-md:grid-cols-2">
                        {hasGithub ? (
                          <InkButton
                            href={project.githubUrl!}
                            external
                            variant="secondary"
                            size="sm"
                            className="max-md:w-full"
                          >
                            <Github
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>GitHub</span>
                          </InkButton>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="inline-flex items-center gap-1.5 border-2 border-[#111111]/30 bg-[#EFECE4]/60 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E] max-md:w-full max-md:min-h-11 max-md:justify-center max-md:px-2"
                          >
                            <Github
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Coming Soon</span>
                          </span>
                        )}

                        {hasDemo ? (
                          <InkButton
                            href={project.demoUrl!}
                            external
                            variant="primary"
                            size="sm"
                            className="max-md:w-full"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </InkButton>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="inline-flex items-center gap-1.5 border-2 border-[#111111]/30 bg-[#EFECE4]/60 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E] max-md:w-full max-md:min-h-11 max-md:justify-center max-md:px-2"
                          >
                            <Clock
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Demo Soon</span>
                          </span>
                        )}
                      </div>
                    </MangaPanel>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Carousel Controls (below card on mobile only) */}
        {renderControls("mt-5 flex md:hidden w-full justify-between")}
      </div>
    </section>
  );
}
