"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Layers } from "lucide-react";

interface FocusRotatorProps {
  label: string;
  roles: string[];
}

export function FocusRotator({ label, roles }: FocusRotatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (roles.length <= 1 || isPaused || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, [isPaused, prefersReducedMotion, roles.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % roles.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + roles.length) % roles.length);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerDown={(e) => {
        pointerStartX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (pointerStartX.current === null) return;
        const deltaX = e.clientX - pointerStartX.current;
        pointerStartX.current = null;
        if (Math.abs(deltaX) > 36) {
          if (deltaX < 0) {
            handleNext();
          } else {
            handlePrev();
          }
        }
      }}
      className="mt-8 border-2 border-[#111111] bg-white bg-halftone p-4 sm:p-5 shadow-[6px_6px_0_#111111] select-none"
    >
      {/* Header Row: Label + Slide Controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#68665E]">
          <Layers className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
          <span>{label}</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Select focus role"
          >
            {roles.map((role, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${role}`}
                  aria-pressed={isActive}
                  className={`h-2 border border-[#111111] transition-[width,background-color] duration-200 cursor-pointer ${
                    isActive
                      ? "w-6 bg-[#E60039]"
                      : "w-2.5 bg-[#EFECE4] hover:bg-[#111111]/30"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next focus role"
            className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#111111] bg-[#EFECE4] text-[#111111] transition-colors duration-150 hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Screen-reader accessible summary of all roles */}
      <ul className="sr-only">
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>

      {/* Horizontal Swipe Track */}
      <div className="mt-3 overflow-hidden border-2 border-[#111111] bg-[#EFECE4]">
        <div
          className="flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {roles.map((role, index) => (
            <div
              key={role}
              aria-hidden={index !== activeIndex}
              className="flex w-full shrink-0 items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-6 min-w-7 items-center justify-center border-2 border-[#111111] bg-[#E60039] px-1.5 font-mono text-[11px] font-bold text-white">
                  0{index + 1}
                </span>
                <span className="truncate font-display italic text-2xl sm:text-3xl leading-none tracking-wide text-[#111111] uppercase">
                  {role}
                </span>
              </div>

              <span className="hidden sm:inline-block font-mono text-[11px] font-bold uppercase tracking-widest text-[#68665E]">
                0{index + 1} / 0{roles.length}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
