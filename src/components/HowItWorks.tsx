import React from "react";
import { PROCESS_STEPS, STATS } from "@/data/navmi";

export function HowItWorks() {
  return (
    <section id="process" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#E4DDD0] pb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              How It Works
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Three quiet steps from{" "}
              <em className="italic text-[#1B3B2B]">brief to bonfire.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
            Planning a company retreat shouldn&apos;t swallow your quarter. You
            bring the intent and the people — we handle every invisible detail
            between.
          </p>
        </div>

        {/* Numbered 01 02 03 Steps */}
        <div className="grid grid-cols-1 divide-y divide-[#E4DDD0] md:grid-cols-3 md:divide-y-0 md:divide-x">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`py-10 md:py-12 ${
                idx === 0
                  ? "md:pr-10"
                  : idx === 1
                    ? "md:px-10"
                    : "md:pl-10"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-editorial text-5xl sm:text-6xl text-[#1B3B2B] tabular-nums">
                  {step.number}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B58E52]">
                  {step.subtitle}
                </span>
              </div>
              <h3 className="mt-6 font-editorial text-3xl text-[#1A1A1A]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="mt-4 overflow-hidden rounded-3xl bg-[#1B3B2B] text-[#FAF9F6] shadow-[0_20px_50px_rgba(27,59,43,0.12)]">
          <div className="grid grid-cols-2 divide-y divide-[#FAF9F6]/12 md:grid-cols-4 md:divide-y-0 md:divide-x">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-start justify-center px-6 py-8 sm:px-9 sm:py-10"
              >
                <span className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-none text-[#E5CFA3] tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/75">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
