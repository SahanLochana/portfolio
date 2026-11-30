"use client";

import { useEffect, useState } from "react";
import { Layers } from "lucide-react";

interface FocusRotatorProps {
  label: string;
  roles: string[];
}

export function FocusRotator({ label, roles }: FocusRotatorProps) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const slides = roles.length > 1 ? [...roles, roles[0]] : roles;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (roles.length <= 1 || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= roles.length ? 1 : prev + 1));
    }, 2500);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, roles.length]);

  const handleTransitionEnd = () => {
    if (index >= roles.length) {
      setAnimate(false);
      setIndex(0);
    }
  };

  return (
    <div className="mt-8 border-2 border-[#111111] bg-white bg-halftone p-4 sm:p-5 shadow-[6px_6px_0_#111111]">
      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#68665E]">
        <Layers className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
        <span>{label}</span>
      </div>

      {/* Screen-reader accessible list of all roles */}
      <ul className="sr-only">
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>

      {/* Vertical Scroll-Up Viewport */}
      <div className="mt-2.5 flex items-center gap-3">
        <span
          className="h-6 w-1.5 shrink-0 bg-[#E60039]"
          aria-hidden="true"
        />
        <div className="h-10 flex-1 overflow-hidden" aria-hidden="true">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={
              animate && !prefersReducedMotion
                ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                : "transition-none"
            }
            style={{ transform: `translateY(-${index * 2.5}rem)` }}
          >
            {slides.map((role, slideIndex) => (
              <div
                key={`${role}-${slideIndex}`}
                className="flex h-10 items-center"
              >
                <span className="truncate font-display italic text-2xl sm:text-3xl leading-none tracking-wide text-[#111111] uppercase">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
