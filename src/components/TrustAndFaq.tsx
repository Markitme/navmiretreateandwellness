"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS, TRUST_PILLARS } from "@/data/navmi";

export function TrustAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 4-column Trust Pillars */}
        <div className="border-b border-[#E4DDD0] pb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
            How We Show Up
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl text-[#1A1A1A]">
            Quiet reliability,{" "}
            <em className="italic text-[#1B3B2B]">measured in calm.</em>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-[#E4DDD0] bg-[#F3EFE8]/55 p-6"
              >
                <span className="font-editorial text-3xl text-[#B58E52] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-editorial text-2xl text-[#1A1A1A]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              The Concierge Desk
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.04] text-[#1A1A1A]">
              Questions teams{" "}
              <em className="italic text-[#1B3B2B]">often ask first.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              Everything from timelines and GST billing to dual-ISP Wi-Fi and
              monsoon rain plans — answered plainly.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E4DDD0] border-t border-b border-[#E4DDD0]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.number}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 py-6 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-editorial text-xl text-[#B58E52] tabular-nums shrink-0">
                        {item.number}
                      </span>
                      <span className="text-base sm:text-[17px] font-medium text-[#1A1A1A] group-hover:text-[#1B3B2B] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4DDD0] text-[#1B3B2B] transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#1B3B2B] text-[#FAF9F6] border-[#1B3B2B]"
                          : "group-hover:border-[#1B3B2B]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden pl-9 sm:pl-12 pr-4">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
