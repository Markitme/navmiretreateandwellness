"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { GLIMPSES } from "@/data/navmi";
import type { EventTypeOption, Glimpse } from "@/types/navmi";
import { OverlayModal } from "./OverlayModal";

interface FieldGlimpsesProps {
  onPlanInspired: (eventType: EventTypeOption, note: string) => void;
}

const CATEGORIES = [
  "All",
  "Wilderness",
  "Coastal",
  "Leadership",
  "Culture",
  "International",
] as const;

export function FieldGlimpses({ onPlanInspired }: FieldGlimpsesProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [page, setPage] = useState(0);
  const [activeGlimpse, setActiveGlimpse] = useState<Glimpse | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const pageSize = 3;
  const filtered =
    category === "All"
      ? GLIMPSES
      : GLIMPSES.filter((g) => g.category === category);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const end = Math.min(start + visible.length, filtered.length);

  useEffect(() => {
    if (!activeGlimpse || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.25));
    }, 100);
    return () => window.clearInterval(timer);
  }, [activeGlimpse, isPlaying]);

  const openGlimpse = (glimpse: Glimpse) => {
    setActiveGlimpse(glimpse);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section id="glimpses" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              Field Glimpses
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Moments captured{" "}
              <em className="italic text-[#1B3B2B]">between the agenda.</em>
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#57534E]">
            <span className="tabular-nums font-medium">
              Showing {filtered.length === 0 ? 0 : start + 1}–{end} of{" "}
              {filtered.length}
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                  aria-label="Previous glimpses"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD0] bg-[#FAF9F6] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => (p + 1) % totalPages)}
                  aria-label="Next glimpses"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD0] bg-[#FAF9F6] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(0);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                category === cat
                  ? "bg-[#1B3B2B] text-[#FAF9F6]"
                  : "border border-[#E4DDD0] bg-[#FAF9F6] text-[#57534E] hover:border-[#1B3B2B]/40 hover:text-[#1B3B2B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visible.map((item) => (
            <article
              key={item.id}
              onClick={() => openGlimpse(item)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#F3EFE8]/60 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(27,59,43,0.1)]"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/80 via-[#0D1A13]/20 to-[#0D1A13]/30" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF9F6]">
                  <span className="rounded-full bg-[#132B1F]/70 px-3 py-1 backdrop-blur-xs border border-white/15">
                    {item.code}
                  </span>
                  <span className="rounded-full bg-[#FAF9F6]/20 px-2.5 py-1 backdrop-blur-xs">
                    {item.durationLabel}
                  </span>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FAF9F6]/60 bg-[#1B3B2B]/70 text-[#FAF9F6] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FAF9F6] group-hover:text-[#1B3B2B]">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-[#FAF9F6]">
                  <div className="inline-flex items-center gap-1.5 text-[11px] text-[#E5CFA3]">
                    <MapPin className="h-3 w-3" />
                    {item.location} · {item.category}
                  </div>
                  <h3 className="mt-1 font-editorial text-2xl leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between px-5 py-4 bg-[#FAF9F6]">
                <span className="text-xs text-[#57534E]">{item.company}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B3B2B] group-hover:text-[#9A5B3F] transition-colors">
                  Play glimpse
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Glimpse Preview Modal */}
      <OverlayModal
        open={Boolean(activeGlimpse)}
        onClose={() => setActiveGlimpse(null)}
        title={activeGlimpse?.title}
        maxWidthClass="max-w-3xl"
        dark
      >
        {activeGlimpse && (
          <div>
            <div className="relative h-72 sm:h-80 w-full overflow-hidden">
              <img
                src={activeGlimpse.image}
                alt={activeGlimpse.imageAlt}
                className={`h-full w-full object-cover transition-transform duration-[8000ms] ease-linear ${
                  isPlaying ? "scale-110" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132B1F] via-[#132B1F]/25 to-black/30" />

              {/* Simulated reel controls */}
              <div className="absolute bottom-5 left-6 right-6">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E5CFA3] mb-2">
                  <span>{activeGlimpse.code} · {activeGlimpse.durationLabel}</span>
                  <span>{isPlaying ? "Playing reel preview" : "Paused"}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-[#E5CFA3] transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#FAF9F6] backdrop-blur-sm hover:bg-white/20 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" /> Resume
                      </>
                    )}
                  </button>
                  <span className="text-xs text-[#FAF9F6]/75 inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#E5CFA3]" />
                    {activeGlimpse.mood}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#E5CFA3]">
                  {activeGlimpse.location} · {activeGlimpse.company}
                </div>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#FAF9F6]">
                  {activeGlimpse.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#FAF9F6]/78">
                  {activeGlimpse.description}
                </p>
              </div>

              <div className="border-t border-white/12 pt-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5CFA3] mb-3">
                  Key Moments On The Ground
                </div>
                <ul className="space-y-2">
                  {activeGlimpse.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#FAF9F6]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5CFA3]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                <span className="text-xs text-[#FAF9F6]/60">
                  Interactive storyboard preview · Real film reel shared with your proposal
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const g = activeGlimpse;
                    setActiveGlimpse(null);
                    const mappedType: EventTypeOption =
                      g.category === "International"
                        ? "International Offsite"
                        : g.category === "Leadership"
                          ? "Leadership Retreat"
                          : "Domestic Corporate Offsite";
                    onPlanInspired(
                      mappedType,
                      `Loved the vibe of ${g.code} ("${g.title}" in ${g.location}).`
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5CFA3] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#132B1F] hover:bg-[#FAF9F6] transition cursor-pointer"
                >
                  Craft a similar moment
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
