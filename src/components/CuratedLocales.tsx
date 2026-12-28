"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, BedDouble, Calendar, MapPin, Sparkles } from "lucide-react";
import { DESTINATIONS } from "@/data/navmi";
import type { Destination, EventTypeOption, PropertyPick } from "@/types/navmi";
import { SlideDrawer } from "./OverlayModal";

interface CuratedLocalesProps {
  activeDestination: Destination | null;
  onOpenDestination: (dest: Destination | null) => void;
  onShortlistProperty: (
    dest: Destination,
    property: PropertyPick,
    eventType: EventTypeOption
  ) => void;
}

export function CuratedLocales({
  activeDestination,
  onOpenDestination,
  onShortlistProperty,
}: CuratedLocalesProps) {
  return (
    <section id="destinations" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              Curated Locales
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Places we have{" "}
              <em className="italic text-[#1B3B2B]">personally walked.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
            Six enduring regions across South India and the Andaman coast. Open
            any locale to browse the exact properties our producers vouch for.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(27,59,43,0.1)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={`${dest.name} curated corporate offsite destination`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/75 via-[#0D1A13]/15 to-transparent" />
                <div className="absolute right-4 top-4 rounded-full bg-[#FAF9F6]/94 px-3 py-1 text-[11px] font-semibold text-[#1B3B2B] shadow-sm">
                  {dest.picksCount} picks
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-[#FAF9F6]">
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#E5CFA3]">
                    {dest.region}
                  </p>
                  <h3 className="mt-0.5 font-editorial text-4xl leading-none">
                    {dest.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {dest.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 text-[11.5px] text-[#57534E]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#9A5B3F]" />
                    {dest.bestSeason}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#9A5B3F]" />
                    {dest.driveFrom}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDestination(dest)}
                  className="mt-5 inline-flex items-center justify-between rounded-full border border-[#1B3B2B]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
                >
                  <span>View properties</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Properties Slide-Over Drawer */}
      <SlideDrawer
        open={Boolean(activeDestination)}
        onClose={() => onOpenDestination(null)}
        title={activeDestination ? `${activeDestination.name} Properties` : undefined}
      >
        {activeDestination && (
          <div>
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={activeDestination.image}
                alt={activeDestination.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132B1F]/90 via-[#132B1F]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-16 text-[#FAF9F6]">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
                  {activeDestination.region} · {activeDestination.picksCount} Curated Stays
                </span>
                <h3 className="mt-1 font-editorial text-4xl sm:text-5xl leading-none">
                  {activeDestination.name}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex flex-wrap gap-3 rounded-xl border border-[#E4DDD0] bg-[#F3EFE8] px-4 py-3 text-xs text-[#1A1A1A]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
                  Best season: <strong>{activeDestination.bestSeason}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#1B3B2B]" />
                  {activeDestination.driveFrom}
                </span>
              </div>

              <div className="space-y-5">
                {activeDestination.properties.map((prop) => (
                  <div
                    key={prop.id}
                    className="overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] shadow-xs"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <img
                        src={prop.image}
                        alt={prop.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#132B1F]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#E5CFA3]">
                        {prop.bestFor}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-editorial text-2xl text-[#1A1A1A] leading-tight">
                            {prop.name}
                          </h4>
                          <p className="text-xs text-[#9A5B3F] font-medium mt-0.5">
                            {prop.style}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F3EFE8] px-3 py-1 text-[11px] font-semibold text-[#1B3B2B]">
                          {prop.rateRange}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 text-xs text-[#57534E]">
                        <BedDouble className="h-3.5 w-3.5 text-[#1B3B2B]" />
                        {prop.rooms}
                      </div>

                      <ul className="mt-3.5 space-y-1.5 border-t border-[#E4DDD0] pt-3.5 text-xs leading-relaxed text-[#57534E]">
                        {prop.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#B58E52]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => {
                          const evtType: EventTypeOption =
                            activeDestination.id === "phuket"
                              ? "International Offsite"
                              : "Domestic Corporate Offsite";
                          onShortlistProperty(activeDestination, prop, evtType);
                        }}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition hover:bg-[#132B1F] cursor-pointer"
                      >
                        Shortlist in Proposal
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </SlideDrawer>
    </section>
  );
}
