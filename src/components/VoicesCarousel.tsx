"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/navmi";
import type { Testimonial } from "@/types/navmi";
import { OverlayModal } from "./OverlayModal";

export function VoicesCarousel() {
  const [index, setIndex] = useState(0);
  const [storyOpen, setStoryOpen] = useState<Testimonial | null>(null);

  const current = TESTIMONIALS[index];
  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="voices"
      className="relative overflow-hidden bg-[#1B3B2B] py-20 lg:py-28 text-[#FAF9F6]"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(212,184,134,0.45) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-white/15 pb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
              Voices From The Field
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl text-[#FAF9F6]">
              Notes written on the flight home.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-editorial text-2xl sm:text-3xl text-[#E5CFA3] tabular-nums">
              {current.indexLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#FAF9F6] transition hover:bg-[#FAF9F6] hover:text-[#1B3B2B] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#FAF9F6] transition hover:bg-[#FAF9F6] hover:text-[#1B3B2B] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Quote */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Quote className="h-9 w-9 text-[#E5CFA3]/60 mb-5" />
            <blockquote className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.14] text-[#FAF9F6]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-base font-semibold text-[#FAF9F6]">
                  {current.name}
                </div>
                <div className="text-sm text-[#FAF9F6]/70">
                  {current.role}, {current.company} · {current.offsiteTitle}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStoryOpen(current)}
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#E5CFA3]/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5CFA3] transition hover:bg-[#E5CFA3] hover:text-[#132B1F] cursor-pointer sm:self-auto"
              >
                Read full story
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-white/15">
              <img
                src={current.image}
                alt={current.offsiteTitle}
                className="h-64 sm:h-72 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E15]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-[#FAF9F6]/90">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#E5CFA3]">
                  {current.location}
                </div>
                <div className="mt-0.5 font-medium">{current.takeaway}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="mt-10 flex items-center gap-2">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View quote ${idx + 1} from ${t.name}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === index
                  ? "w-10 bg-[#E5CFA3]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Full Story Modal */}
      <OverlayModal
        open={Boolean(storyOpen)}
        onClose={() => setStoryOpen(null)}
        title={storyOpen ? `${storyOpen.company} Story` : undefined}
        maxWidthClass="max-w-2xl"
      >
        {storyOpen && (
          <div>
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={storyOpen.image}
                alt={storyOpen.offsiteTitle}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132B1F]/80 via-[#132B1F]/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-[#FAF9F6]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
                  {storyOpen.offsiteTitle} · {storyOpen.groupSize}
                </span>
                <h3 className="mt-1 font-editorial text-3xl">
                  {storyOpen.company}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="inline-flex rounded-full bg-[#F3EFE8] border border-[#E4DDD0] px-3.5 py-1 text-xs font-medium text-[#1B3B2B]">
                Outcome: {storyOpen.takeaway}
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#1A1A1A]">
                {storyOpen.fullStory.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#E4DDD0] pt-5">
                <div>
                  <div className="text-sm font-semibold text-[#1B3B2B]">
                    {storyOpen.name}
                  </div>
                  <div className="text-xs text-[#57534E]">
                    {storyOpen.role}, {storyOpen.company}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStoryOpen(null)}
                  className="rounded-full bg-[#1B3B2B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#132B1F] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </OverlayModal>
    </section>
  );
}
