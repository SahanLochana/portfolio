"use client";

import { useEffect, useState } from "react";

export interface RoleBadgeItem {
  label: string;
  tone: "gold" | "cyan" | "crimson";
}

interface RoleBadgeRotatorProps {
  items: RoleBadgeItem[];
}

const toneClasses: Record<RoleBadgeItem["tone"], string> = {
  gold: "bg-[#D49200] text-[#111111] border-[#111111]",
  cyan: "bg-[#0077B6] text-white border-[#111111]",
  crimson: "bg-[#E60039] text-white border-[#111111]",
};

export function RoleBadgeRotator({ items }: RoleBadgeRotatorProps) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const slides = items.length > 1 ? [...items, items[0]] : items;
  const activeItem = slides[index] ?? items[0];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (items.length <= 1 || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= items.length ? 1 : prev + 1));
    }, 2400);

    return () => window.clearInterval(intervalId);
  }, [items.length, prefersReducedMotion]);

  const handleTransitionEnd = () => {
    if (index >= items.length) {
      setAnimate(false);
      setIndex(0);
    }
  };

  return (
    <span
      className={`inline-flex max-w-full min-w-0 items-center -skew-x-12 border-2 px-3 py-1 max-sm:px-2.5 max-sm:py-0.5 max-[360px]:px-2 font-mono text-xs max-sm:text-[10px] max-[360px]:text-[9.5px] font-bold uppercase tracking-widest max-sm:tracking-wider max-[360px]:tracking-normal transition-colors duration-300 ${toneClasses[activeItem.tone]}`}
    >
      {/* Screen-reader accessible list */}
      <span className="sr-only">
        {items.map((item) => item.label).join(", ")}
      </span>

      {/* Counter-skewed vertical slide-up viewport */}
      <span className="skew-x-12 block h-4 overflow-hidden" aria-hidden="true">
        <span
          onTransitionEnd={handleTransitionEnd}
          className={
            animate && !prefersReducedMotion
              ? "flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "flex flex-col transition-none"
          }
          style={{ transform: `translateY(-${index * 1}rem)` }}
        >
          {slides.map((item, slideIndex) => (
            <span
              key={`${item.label}-${slideIndex}`}
              className="flex h-4 items-center whitespace-nowrap leading-none"
            >
              {item.label}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
