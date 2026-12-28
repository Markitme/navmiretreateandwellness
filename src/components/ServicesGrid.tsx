"use client";

import React from "react";
import {
  ArrowUpRight,
  Compass,
  Crown,
  Gift,
  Globe,
  Presentation,
  Users,
} from "lucide-react";
import { SERVICES } from "@/data/navmi";
import type { EventTypeOption, ServiceItem } from "@/types/navmi";

interface ServicesGridProps {
  onSelectService: (eventType: EventTypeOption, note: string) => void;
}

const ICONS: Record<ServiceItem["iconName"], React.FC<{ className?: string }>> = {
  Compass,
  Users,
  Crown,
  Presentation,
  Globe,
  Gift,
};

export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  return (
    <section id="services" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              What We Do
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Six ways we bring{" "}
              <em className="italic text-[#1B3B2B]">teams together.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
            Whether it is twelve founders in a lakeside villa or four hundred
            employees celebrating a landmark year, our craft stays quiet and
            exact.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => {
            const Icon = ICONS[svc.iconName];
            return (
              <div
                key={svc.id}
                onClick={() =>
                  onSelectService(
                    svc.eventType,
                    `Interested in ${svc.title} (${svc.idealFor}).`
                  )
                }
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF9F6] hover:shadow-[0_20px_44px_rgba(27,59,43,0.14)] cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-editorial text-4xl text-[#B58E52] tabular-nums transition-colors group-hover:text-[#E5CFA3]">
                      {svc.number}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DDD0] bg-[#F3EFE8] text-[#1B3B2B] transition-colors group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-[#E5CFA3]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-7 font-editorial text-3xl leading-tight text-[#1A1A1A] transition-colors group-hover:text-[#FAF9F6]">
                    {svc.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#9A5B3F] transition-colors group-hover:text-[#E5CFA3]">
                    {svc.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#57534E] transition-colors group-hover:text-[#FAF9F6]/80">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E4DDD0] pt-4 transition-colors group-hover:border-white/15">
                  <span className="text-xs text-[#57534E] transition-colors group-hover:text-[#FAF9F6]/70">
                    {svc.idealFor}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B3B2B] transition-colors group-hover:text-[#E5CFA3]">
                    Inquire
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
