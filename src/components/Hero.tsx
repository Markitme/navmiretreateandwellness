"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/navmi";

interface HeroProps {
  onStartPlanning: () => void;
}

export function Hero({ onStartPlanning }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      const nextIdx = Math.min(
        HERO_SLIDES.length - 1,
        Math.floor(clamped * HERO_SLIDES.length * 0.9999)
      );
      setActiveIndex(nextIdx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToSlide = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    // Aim neatly inside the slide's band
    const targetFraction =
      HERO_SLIDES.length === 1 ? 0 : idx / HERO_SLIDES.length + 0.04;
    const clampedFraction = Math.min(0.98, Math.max(0, targetFraction));
    window.scrollTo({
      top: sectionTop + clampedFraction * scrollable,
      behavior: "smooth",
    });
  };

  const activeSlide = HERO_SLIDES[activeIndex];
  const isLastSlide = activeIndex === HERO_SLIDES.length - 1;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[360vh] w-full bg-[#132B1F]"
      aria-label="Navmi featured retreats showcase"
    >
      {/* Sticky viewport frame — stays fixed until all hero slides finish */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#132B1F] pt-24 sm:pt-28 pb-6 sm:pb-10 lg:pb-12">
        {/* Layered Background Slides */}
        <div className="absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
                  isActive
                    ? "opacity-100 scale-100 z-[1]"
                    : "opacity-0 scale-[1.06] z-0 pointer-events-none"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            );
          })}

          <div
            className="absolute inset-0 z-[2]"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,29,21,0.56) 0%, rgba(14,29,21,0.34) 40%, rgba(14,29,21,0.84) 100%)",
            }}
          />
          <div
            className="absolute inset-0 z-[2]"
            style={{
              background:
                "radial-gradient(circle at 20% 80%, rgba(27,59,43,0.48) 0%, transparent 58%)",
            }}
          />
        </div>

        {/* Right vertical slide rail (desktop) */}
        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-10">
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#E5CFA3] tabular-nums">
            0{activeIndex + 1}
          </span>
          <div className="flex flex-col items-center gap-2.5">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Jump to slide ${idx + 1}: ${slide.eyebrow}`}
                  className={`w-1 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "h-10 bg-[#E5CFA3]"
                      : "h-4 bg-[#FAF9F6]/35 hover:bg-[#FAF9F6]/70"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#FAF9F6]/55 tabular-nums">
            0{HERO_SLIDES.length}
          </span>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 sm:px-8">
          <div className="my-auto py-2 sm:py-4 pr-0 md:pr-14">
            <div key={activeSlide.id} className="animate-slide-text max-w-3xl lg:max-w-4xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF9F6]/30 bg-[#132B1F]/55 px-3.5 py-1.5 backdrop-blur-sm mb-4 sm:mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4B886] animate-brand-pulse shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6]/90">
                  {activeSlide.eyebrow}
                </span>
              </div>

              <h1 className="font-editorial text-[clamp(2.35rem,5.2vw,4.95rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#FAF9F6]">
                {activeSlide.headlineStart}
                <em className="italic font-normal text-[#E5CFA3]">
                  {activeSlide.headlineAccent}
                </em>
                {activeSlide.headlineEnd && (
                  <>
                    <br className="hidden sm:inline" />{" "}
                    {activeSlide.headlineEnd}
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#FAF9F6]/85 font-light">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartPlanning}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF9F6] px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-[#1B3B2B] shadow-lg transition hover:bg-[#E5CFA3] hover:-translate-y-0.5 cursor-pointer"
              >
                Let&apos;s Craft Your Offsite
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("destinations")}
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/40 bg-[#FAF9F6]/5 px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium text-[#FAF9F6] backdrop-blur-xs transition hover:bg-[#FAF9F6]/15 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Curated Locales
              </button>
            </div>
          </div>

          {/* Bottom slide controls + progress line */}
          <div className="pt-4 space-y-3.5">
            {/* Scroll progress track */}
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#FAF9F6]/18">
              <div
                className="h-full rounded-full bg-[#E5CFA3] transition-[width] duration-150 ease-out"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] tracking-[0.04em] text-[#FAF9F6]/80">
                <span className="font-editorial text-xl text-[#E5CFA3] tabular-nums">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <span className="text-[#D4B886]">•</span>
                <span>{activeSlide.locationNote}</span>
              </div>

              {/* Mobile dots + Scroll prompt */}
              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="flex items-center gap-2 md:hidden">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-7 bg-[#E5CFA3]"
                          : "w-2 bg-[#FAF9F6]/35"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isLastSlide
                      ? scrollTo("process")
                      : scrollToSlide(activeIndex + 1)
                  }
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/85 hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span>
                    {isLastSlide
                      ? "Continue to page"
                      : `Next slide (0${activeIndex + 2}/0${HERO_SLIDES.length})`}
                  </span>
                  <ArrowDown className="animate-scroll-bob h-3.5 w-3.5 text-[#D4B886]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
