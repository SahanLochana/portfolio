"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setDrawerOpen(false);
          return;
        }

        if (event.key === "Tab" && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.body.style.overflow = "";
      toggleButtonRef.current?.focus();
    }
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-[#111111] transition-colors duration-150 ${
        scrolled ? "bg-white/95 backdrop-blur-sm" : "bg-[#F6F4EE]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60039]"
          aria-label="Sahan Lochana — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#E60039] font-display italic text-xl leading-none text-white shadow-[3px_3px_0_#111111] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
            {siteConfig.initials}
          </span>
          <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#111111]">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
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

        {/* Mobile Hamburger Button */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label="Open navigation menu"
          className="inline-flex md:hidden h-10 w-10 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-[transform,box-shadow] duration-150 cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#111111]/55 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l-2 border-[#111111] bg-[#F6F4EE] p-6 shadow-[-6px_0_0_#111111]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#111111] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center border-2 border-[#111111] bg-[#E60039] font-display italic text-lg text-white">
                  {siteConfig.initials}
                </span>
                <span className="font-mono text-xs font-bold tracking-widest text-[#111111]">
                  MENU
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-8 flex-1">
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between border-2 border-[#111111] bg-white px-4 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-[#111111] shadow-[4px_4px_0_#111111] transition-[transform,box-shadow,background-color] duration-150 hover:bg-[#EFECE4] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    >
                      <span>{link.label}</span>
                      <span className="text-[#E60039]">{link.number}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t-2 border-[#111111] pt-5">
              <div className="inline-flex w-full items-center justify-center gap-2.5 border-2 border-[#111111] bg-[#EFECE4] px-3 py-2.5 shadow-[3px_3px_0_#111111]">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
                  {siteConfig.statusText}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
