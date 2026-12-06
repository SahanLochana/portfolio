"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, X } from "lucide-react";
import {
  certificates,
  certificatesData,
  type Certificate,
} from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function Certificates() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [startIndex, setStartIndex] = useState(0);
  const [activeCertificate, setActiveCertificate] =
    useState<Certificate | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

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

  useEffect(() => {
    if (!activeCertificate) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCertificate(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus({ preventScroll: true });
    };
  }, [activeCertificate]);

  const maxIndex = Math.max(0, certificates.length - visibleCount);
  const currentIndex = Math.min(startIndex, maxIndex);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));
  };

  const openModal = (certificate: Certificate, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setActiveCertificate(certificate);
  };

  const trackVars = {
    "--visible-cards": visibleCount,
  } as CSSProperties;

  const counterText =
    visibleCount === 1
      ? `${String(currentIndex + 1).padStart(2, "0")} / ${String(certificates.length).padStart(2, "0")}`
      : `${String(currentIndex + 1).padStart(2, "0")}–${String(
          Math.min(certificates.length, currentIndex + visibleCount),
        ).padStart(2, "0")} / ${String(certificates.length).padStart(2, "0")}`;

  const renderControls = (extraClassName: string) =>
    certificates.length > 1 ? (
      <div className={`items-center gap-3 ${extraClassName}`}>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
          {counterText}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous certificates"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next certificates"
            className="inline-flex h-10 w-10 max-md:h-11 max-md:w-11 items-center justify-center border-2 border-[#111111] bg-white text-[#111111] shadow-ink-sm transition-[transform,box-shadow,background-color,opacity] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    ) : null;

  return (
    <>
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="py-20 md:py-24 max-md:py-14 max-md:scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 max-md:gap-4 md:flex-row md:items-end md:justify-between">
            <div className="[&>div]:mb-0">
              <SectionHeading
                number={certificatesData.sectionNumber}
                title={certificatesData.sectionTitle}
                subtitle={certificatesData.subtitle}
                id="certificates-heading"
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
                {certificates.map((certificate) => {
                  const hasCredentialUrl = Boolean(
                    certificate.credentialUrl?.trim(),
                  );

                  return (
                    <div
                      key={certificate.number}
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
                              {certificate.number}
                            </span>
                            <SkewBadge tone="cyan">
                              {certificate.category}
                            </SkewBadge>
                          </div>

                          {/* Certificate Preview & Metadata */}
                          <div className="p-5 sm:p-6">
                            <button
                              type="button"
                              onClick={(e) =>
                                openModal(certificate, e.currentTarget)
                              }
                              aria-label={`Preview ${certificate.title}`}
                              className="group relative block aspect-4/3 w-full overflow-hidden border-2 border-[#111111] bg-white shadow-ink-sm transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-ink motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 cursor-pointer"
                            >
                              <Image
                                src={certificate.image}
                                alt={`${certificate.title} issued by ${certificate.issuer}`}
                                fill
                                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                className="object-cover"
                              />
                            </button>

                            <h3 className="mt-4 font-display italic text-2xl sm:text-3xl leading-[0.95] tracking-wide text-[#111111] uppercase">
                              {certificate.title}
                            </h3>

                            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E]">
                              {certificate.issuer} &middot; {certificate.date}
                            </p>

                            {/* Skills Covered Pills */}
                            <ul
                              aria-label={`${certificate.title} skills covered`}
                              className="mt-4 flex flex-wrap gap-2"
                            >
                              {certificate.skills.map((skill) => (
                                <li
                                  key={skill}
                                  className="border-2 border-[#111111] bg-[#F6F4EE] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]"
                                >
                                  {skill}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Action Links Footer */}
                        <div
                          className={`border-t-2 border-[#111111] bg-white bg-halftone px-5 py-4 sm:px-6 flex flex-nowrap items-center gap-3 max-md:grid ${
                            hasCredentialUrl
                              ? "max-md:grid-cols-2"
                              : "max-md:grid-cols-1"
                          }`}
                        >
                          <InkButton
                            type="button"
                            onClick={(e) =>
                              openModal(certificate, e.currentTarget)
                            }
                            aria-label={`View ${certificate.title}`}
                            variant="secondary"
                            size="sm"
                            className="whitespace-nowrap max-md:w-full"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View</span>
                          </InkButton>

                          {hasCredentialUrl && (
                            <InkButton
                              href={certificate.credentialUrl!}
                              external
                              variant="primary"
                              size="sm"
                              className="whitespace-nowrap max-md:w-full"
                            >
                              <span>Verify</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </InkButton>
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

      {/* Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#111111]/70 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setActiveCertificate(null)}
          />

          <div className="relative z-10 w-full max-w-3xl max-h-[90dvh] overflow-y-auto border-2 border-[#111111] bg-[#F6F4EE] shadow-ink-lg">
            <div className="flex items-center justify-between gap-4 border-b-2 border-[#111111] bg-[#111111] px-5 py-3 text-white">
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                {activeCertificate.number} {"//"} {activeCertificate.category}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-white bg-[#E60039] text-white transition-transform duration-150 active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="overflow-hidden border-2 border-[#111111] bg-white shadow-ink-sm">
                <Image
                  src={activeCertificate.image}
                  alt={activeCertificate.title}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="block h-auto w-full"
                />
              </div>

              <div className="mt-5">
                <h3
                  id="certificate-modal-title"
                  className="font-display italic text-2xl sm:text-3xl leading-none tracking-wide text-[#111111] uppercase"
                >
                  {activeCertificate.title}
                </h3>
                <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E]">
                  {activeCertificate.issuer} &middot; {activeCertificate.date}
                </p>
                {activeCertificate.credentialId && (
                  <p className="mt-2 break-all font-mono text-[11px] text-[#3A3A3A]">
                    ID: {activeCertificate.credentialId}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
