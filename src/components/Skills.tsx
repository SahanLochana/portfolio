"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { skillCategories, skills, type SkillCategory } from "@/data/portfolio";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FilterOption = "ALL" | SkillCategory;

const MOBILE_PAGE_SIZE = 8;
const DESKTOP_PAGE_SIZE = 15;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("ALL");
  const [isMobile, setIsMobile] = useState(false);
  const [page, setPage] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const filteredSkills = useMemo(
    () =>
      isMobile || activeCategory === "ALL"
        ? skills
        : skills.filter((skill) => skill.category === activeCategory),
    [activeCategory, isMobile],
  );

  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;

  const skillPages = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < filteredSkills.length; i += pageSize) {
      chunks.push(filteredSkills.slice(i, i + pageSize));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [filteredSkills, pageSize]);

  const totalPages = skillPages.length;
  const currentPage = Math.min(page, totalPages - 1);
  const startOffset = currentPage * pageSize;
  const currentPageItems = skillPages[currentPage] ?? [];
  const showPagination = filteredSkills.length > pageSize;

  const canGoPrev = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  const handleSelectCategory = (category: FilterOption) => {
    setActiveCategory(category);
    setPage(0);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(0, Math.min(prev, totalPages - 1) - 1));
  };

  const handleNextPage = () => {
    setPage((prev) =>
      Math.min(totalPages - 1, Math.min(prev, totalPages - 1) + 1),
    );
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % skillCategories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = skillCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextCategory = skillCategories[nextIndex];
    handleSelectCategory(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  const counterText = `${String(startOffset + 1).padStart(2, "0")}–${String(
    startOffset + currentPageItems.length,
  ).padStart(2, "0")} / ${String(filteredSkills.length).padStart(2, "0")}`;

  const renderControls = (extraClassName: string) =>
    showPagination ? (
      <div className={`items-center gap-3 ${extraClassName}`}>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
          {counterText}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={!canGoPrev}
            aria-label="Previous skills"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNextPage}
            disabled={!canGoNext}
            aria-label="Next skills"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    ) : null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-14 md:py-16 max-md:py-10 max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 max-md:gap-4 md:flex-row md:items-end md:justify-between">
          <div className="[&>div]:mb-0">
            <SectionHeading
              number="02"
              title="Skills"
              subtitle="Core languages, frameworks, and databases I use to build mobile and full-stack software."
              id="skills-heading"
            />
          </div>

          {/* Desktop Carousel Controls */}
          {renderControls("hidden md:flex self-start md:self-auto")}
        </div>

        {/* Category Filter Tabs (hidden on mobile view) */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 md:mt-10 mb-8 hidden md:flex flex-wrap gap-3"
        >
          {skillCategories.map((category, index) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${category}`}
                aria-selected={isSelected}
                aria-controls="skills-grid"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectCategory(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`border-2 border-[#111111] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-[transform,box-shadow,background-color,color] duration-150 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0 ${
                  isSelected
                    ? "bg-[#E60039] text-white shadow-ink-sm"
                    : "bg-white text-[#111111] shadow-ink-sm hover:bg-[#EFECE4] hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal Paginated Skill Carousel */}
        <div className="max-md:mt-5">
          <div
            id="skills-grid"
            role="tabpanel"
            aria-labelledby={`tab-${isMobile ? "ALL" : activeCategory}`}
            className="overflow-hidden touch-pan-y pt-1 pl-1 pr-2.5 pb-2.5 -mt-1 -ml-1 -mr-2.5 -mb-2.5"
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
                handleNextPage();
              } else {
                handlePrevPage();
              }
            }}
          >
            <div
              className="flex items-start gap-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: `translateX(calc(-1 * ${currentPage} * (100% + 1.5rem)))`,
              }}
            >
              {skillPages.map((pageItems, pageIndex) => (
                <div
                  key={pageIndex}
                  aria-hidden={pageIndex !== currentPage}
                  className="grid w-full shrink-0 grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                >
                  {pageItems.map((skill) => (
                    <MangaPanel
                      key={skill.name}
                      interactive
                      className="flex h-full flex-col justify-between gap-3 p-5 max-sm:p-4 max-sm:gap-3"
                    >
                      <span className="font-mono text-[11px] max-md:text-xs font-bold uppercase tracking-widest text-[#68665E]">
                        {skill.category}
                      </span>
                      <h3 className="font-display italic text-2xl sm:text-3xl max-[360px]:text-xl wrap-break-word leading-none tracking-wide text-[#111111] uppercase">
                        {skill.name}
                      </h3>
                    </MangaPanel>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Carousel Controls (below grid on mobile only) */}
        {renderControls("mt-5 flex md:hidden w-full justify-between")}
      </div>
    </section>
  );
}
