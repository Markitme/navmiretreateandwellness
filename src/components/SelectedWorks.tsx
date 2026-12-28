"use client";

import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";
import { CASE_STUDIES } from "@/data/navmi";
import type { CaseStudy, EventTypeOption } from "@/types/navmi";
import { OverlayModal } from "./OverlayModal";

interface SelectedWorksProps {
  onRequestSimilar: (eventType: EventTypeOption, note: string) => void;
}

export function SelectedWorks({ onRequestSimilar }: SelectedWorksProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const slide = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 440);
    el.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="works"
      className="bg-[#F3EFE8] py-20 lg:py-28 border-y border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              Selected Works
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Retreats crafted for{" "}
              <em className="italic text-[#1B3B2B]">remarkable teams.</em>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => slide("left")}
              aria-label="Scroll case studies left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1B3B2B]/25 bg-[#FAF9F6] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide("right")}
              aria-label="Scroll case studies right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1B3B2B]/25 bg-[#FAF9F6] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="no-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {CASE_STUDIES.map((cs, i) => (
            <article
              key={cs.id}
              className="group flex w-[86vw] sm:w-[400px] lg:w-[430px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] transition-shadow hover:shadow-[0_18px_40px_rgba(27,59,43,0.09)]"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={cs.image}
                  alt={cs.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E15]/60 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6]/92 px-3 py-1 text-[11px] font-medium text-[#1B3B2B] backdrop-blur-xs">
                  <MapPin className="h-3 w-3 text-[#9A5B3F]" />
                  {cs.location}
                </div>
                <span className="absolute right-4 bottom-3 font-editorial text-2xl text-[#FAF9F6]/90 tabular-nums">
                  0{i + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#57534E]">
                  <span className="font-semibold text-[#9A5B3F]">
                    {cs.client}
                  </span>
                  <span>{cs.industry}</span>
                </div>

                <h3 className="mt-3 font-editorial text-[27px] leading-[1.12] text-[#1A1A1A]">
                  {cs.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#57534E] line-clamp-3">
                  {cs.summary}
                </p>

                <div className="mt-5 flex items-center gap-4 border-t border-[#E4DDD0] pt-4 text-xs text-[#57534E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#1B3B2B]" />
                    {cs.participants}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
                    {cs.duration}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(cs)}
                  className="mt-5 inline-flex items-center justify-between rounded-full border border-[#1B3B2B]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <OverlayModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div>
            <div className="relative h-64 sm:h-72 w-full overflow-hidden">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132B1F]/85 via-[#132B1F]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF9F6]">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
                  {selected.client} · {selected.industry}
                </div>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl leading-tight">
                  {selected.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#FAF9F6]/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#E5CFA3]" />
                    {selected.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#E5CFA3]" />
                    {selected.participants}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#E5CFA3]" />
                    {selected.duration}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Outcome strip */}
              <div className="grid grid-cols-3 gap-3 rounded-2xl border border-[#E4DDD0] bg-[#F3EFE8] p-4 sm:p-5">
                {selected.outcomes.map((o) => (
                  <div key={o.label}>
                    <div className="font-editorial text-2xl sm:text-3xl text-[#1B3B2B] tabular-nums">
                      {o.value}
                    </div>
                    <div className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                      {o.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A5B3F]">
                  The Brief &amp; Challenge
                </h4>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
                  {selected.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A5B3F]">
                  How Navmi Shaped It
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.approach.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#1A1A1A]"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B3B2B] text-[10px] font-semibold text-[#FAF9F6]">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote className="rounded-2xl border-l-4 border-[#B58E52] bg-[#F3EFE8]/70 px-5 py-4">
                <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-[#1A1A1A]">
                  &ldquo;{selected.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs text-[#57534E]">
                  <strong className="text-[#1B3B2B] font-semibold">
                    {selected.quoteAuthor}
                  </strong>{" "}
                  — {selected.quoteRole}
                </footer>
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DDD0] pt-5">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E] hover:text-[#1A1A1A] cursor-pointer"
                >
                  Close preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cs = selected;
                    setSelected(null);
                    onRequestSimilar(
                      cs.eventType,
                      `Inspired by the ${cs.client} case study in ${cs.location} (${cs.participants}, ${cs.duration}).`
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition hover:bg-[#132B1F] cursor-pointer"
                >
                  Plan a similar retreat
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </OverlayModal>
    </section>
  );
}
