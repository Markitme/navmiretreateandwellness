"use client";

import React from "react";
import { ArrowRight, Calendar, Check, Users } from "lucide-react";
import { FORMAT_OPTIONS } from "@/data/navmi";
import type { EventTypeOption } from "@/types/navmi";

interface FormatPickerProps {
  selectedEventType: EventTypeOption;
  onPickFormat: (eventType: EventTypeOption, note: string) => void;
}

export function FormatPicker({
  selectedEventType,
  onPickFormat,
}: FormatPickerProps) {
  return (
    <section
      id="formats"
      className="bg-[#F3EFE8] py-20 lg:py-28 border-y border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
            Pick Your Format
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
            Start with the rhythm that{" "}
            <em className="italic text-[#1B3B2B]">suits your team.</em>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
            Choose a format below to pre-select it in the proposal desk and
            unlock our curated sample itineraries.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FORMAT_OPTIONS.map((fmt) => {
            const isActive = selectedEventType === fmt.eventType;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() =>
                  onPickFormat(
                    fmt.eventType,
                    `Selected format: ${fmt.title} (${fmt.duration}, ${fmt.groupSize}).`
                  )
                }
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  isActive
                    ? "border-[#1B3B2B] bg-[#FAF9F6] ring-2 ring-[#1B3B2B]/15 shadow-[0_18px_40px_rgba(27,59,43,0.12)]"
                    : "border-[#E4DDD0] bg-[#FAF9F6] hover:border-[#1B3B2B]/60 hover:shadow-[0_16px_34px_rgba(27,59,43,0.09)]"
                }`}
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={fmt.image}
                    alt={fmt.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-[#FAF9F6]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1B3B2B]">
                    {fmt.label}
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#FAF9F6]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#E5CFA3]" />
                      {fmt.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#E5CFA3]" />
                      {fmt.groupSize}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-editorial text-3xl text-[#1A1A1A]">
                    {fmt.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                    {fmt.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E4DDD0] pt-4 text-xs sm:text-[13px] text-[#1A1A1A]">
                    {fmt.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B3B2B]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#9A5B3F]">
                      {fmt.priceHint}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition group-hover:bg-[#132B1F]">
                      {isActive ? "Selected" : "Select format"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
