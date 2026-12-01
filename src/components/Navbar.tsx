"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-[#111111] transition-colors duration-150 max-md:hidden ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm"
          : "bg-[#F6F4EE]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 max-md:gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link
          href="#top"
          className="group flex min-w-0 items-center gap-3 max-md:gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60039]"
          aria-label="Sahan Lochana — Back to top"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#E60039] font-display italic text-xl leading-none text-white shadow-[3px_3px_0_#111111] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
            {siteConfig.initials}
          </span>
          <span className="whitespace-nowrap font-mono text-xs sm:text-sm font-bold tracking-widest max-md:tracking-wider max-[360px]:tracking-normal text-[#111111]">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111111] transition-colors duration-150 hover:text-[#E60039] py-1"
                >
                  <span className="text-[#E60039]">{link.number}.</span>
                  <span className="border-b-2 border-transparent group-hover:border-[#E60039] transition-colors duration-150">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Status Pill */}
          <div className="hidden lg:inline-flex items-center gap-2 border-2 border-[#111111] bg-[#EFECE4] px-3 py-1 shadow-[3px_3px_0_#111111]">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]">
              {siteConfig.statusText}
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
