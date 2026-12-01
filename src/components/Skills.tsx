"use client";

import { useRef, useState } from "react";
import { skillCategories, skills, type SkillCategory } from "@/data/portfolio";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FilterOption = "ALL" | SkillCategory;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("ALL");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredSkills =
    activeCategory === "ALL"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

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
    setActiveCategory(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 md:py-24 max-md:py-14 max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          title="Skills"
          subtitle="Core languages, frameworks, and databases I use to build mobile and full-stack software."
          id="skills-heading"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap max-md:flex-nowrap gap-3 max-sm:gap-1.5"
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
                onClick={() => setActiveCategory(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`border-2 border-[#111111] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-[transform,box-shadow,background-color,color] duration-150 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0 max-md:min-h-11 max-sm:inline-flex max-sm:items-center max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-2 max-sm:text-[10px] max-sm:tracking-normal max-[360px]:px-1.5 max-[360px]:text-[9.5px] ${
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

        {/* Filtered Skill Cards */}
        <div
          id="skills-grid"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {filteredSkills.map((skill) => (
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
      </div>
    </section>
  );
}
