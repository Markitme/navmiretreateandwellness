"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Calculator, Check, Sparkles } from "lucide-react";
import { BUDGET_PRESETS, formatINR } from "@/data/navmi";
import type { EventTypeOption } from "@/types/navmi";

interface InvestmentPlannerProps {
  onSendEstimate: (eventType: EventTypeOption, note: string) => void;
}

type TierKey = "Standard" | "Premium" | "Luxury" | "International";

const TIER_CONFIG: Record<
  TierKey,
  {
    dailyLow: number;
    dailyHigh: number;
    label: string;
    desc: string;
    eventType: EventTypeOption;
    destinations: string[];
  }
> = {
  Standard: {
    dailyLow: 5800,
    dailyHigh: 7800,
    label: "Boutique 3–4★ resorts",
    desc: "Comfortable nature lodges, shared rooms, regional catering & transfers.",
    eventType: "Domestic Corporate Offsite",
    destinations: ["Wayanad", "Pondicherry", "Coorg"],
  },
  Premium: {
    dailyLow: 8800,
    dailyHigh: 12200,
    label: "Design-led 4–5★ estates",
    desc: "Curated boutique buyouts, full AV production, signature evening socials.",
    eventType: "Domestic Corporate Offsite",
    destinations: ["Coorg", "Goa", "Kumarakom"],
  },
  Luxury: {
    dailyLow: 15500,
    dailyHigh: 22000,
    label: "Ultra-luxury private villas",
    desc: "Single-occupancy suites, private chefs, wellness & high-touch stewardship.",
    eventType: "Leadership Retreat",
    destinations: ["Kumarakom", "Coorg", "South Goa"],
  },
  International: {
    dailyLow: 17500,
    dailyHigh: 26000,
    label: "Flights + island/overseas stay",
    desc: "Phuket, Bali or Vietnam retreats incl. group logistics, villas & gala night.",
    eventType: "International Offsite",
    destinations: ["Phuket", "Bali", "Da Nang"],
  },
};

export function InvestmentPlanner({ onSendEstimate }: InvestmentPlannerProps) {
  const [activeTab, setActiveTab] = useState<"quick" | "manual">("quick");
  const [presetId, setPresetId] = useState<string>(BUDGET_PRESETS[0].id);

  // Manual Calculator State
  const [teamSize, setTeamSize] = useState(60);
  const [duration, setDuration] = useState(3);
  const [tier, setTier] = useState<TierKey>("Premium");

  const activePreset =
    BUDGET_PRESETS.find((p) => p.id === presetId) ?? BUDGET_PRESETS[0];

  const calc = useMemo(() => {
    const cfg = TIER_CONFIG[tier];
    // Economy-of-scale gentle discount above 80 guests
    const scaleFactor =
      teamSize >= 180 ? 0.88 : teamSize >= 100 ? 0.93 : teamSize <= 20 ? 1.08 : 1;
    const perPersonLow = Math.round((cfg.dailyLow * duration * scaleFactor) / 500) * 500;
    const perPersonHigh =
      Math.round((cfg.dailyHigh * duration * scaleFactor) / 500) * 500;
    const intlFlightBuffer = tier === "International" ? 22000 : 0;
    const ppLow = perPersonLow + intlFlightBuffer;
    const ppHigh = perPersonHigh + (tier === "International" ? 30000 : 0);

    return {
      ppLow,
      ppHigh,
      totalLow: ppLow * teamSize,
      totalHigh: ppHigh * teamSize,
      cfg,
    };
  }, [teamSize, duration, tier]);

  return (
    <section
      id="planner"
      className="bg-[#F3EFE8] py-20 lg:py-28 border-y border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              Investment Planner
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1A1A1A]">
              Estimate the canvas{" "}
              <em className="italic text-[#1B3B2B]">before we speak.</em>
            </h2>
          </div>

          {/* Tabs */}
          <div className="inline-flex rounded-full border border-[#E4DDD0] bg-[#FAF9F6] p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("quick")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === "quick"
                  ? "bg-[#1B3B2B] text-[#FAF9F6]"
                  : "text-[#57534E] hover:text-[#1B3B2B]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Quick Estimate
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("manual")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === "manual"
                  ? "bg-[#1B3B2B] text-[#FAF9F6]"
                  : "text-[#57534E] hover:text-[#1B3B2B]"
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Manual Calculator
            </button>
          </div>
        </div>

        {/* Panel */}
        <div className="mt-10 rounded-3xl border border-[#E4DDD0] bg-[#FAF9F6] p-6 sm:p-10 shadow-[0_14px_40px_rgba(27,59,43,0.06)]">
          {activeTab === "quick" ? (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#57534E] mb-3.5">
                  Choose a common retreat scenario
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPresetId(preset.id)}
                      className={`rounded-full px-5 py-2.5 text-sm font-medium transition cursor-pointer ${
                        preset.id === activePreset.id
                          ? "bg-[#1B3B2B] text-[#FAF9F6] shadow-sm"
                          : "border border-[#E4DDD0] bg-[#F3EFE8]/70 text-[#1A1A1A] hover:border-[#1B3B2B]/50"
                      }`}
                    >
                      {preset.chipLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Summary details */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A5B3F]">
                      {activePreset.tier} Tier · {activePreset.duration} ·{" "}
                      {activePreset.groupSize}
                    </span>
                    <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl text-[#1A1A1A]">
                      {activePreset.title}
                    </h3>
                  </div>

                  <ul className="space-y-2.5">
                    {activePreset.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-sm text-[#1A1A1A]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B2B]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534E] mb-2">
                      Recommended Locales
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activePreset.recommendedDestinations.map((dest) => (
                        <span
                          key={dest}
                          className="rounded-full border border-[#E4DDD0] bg-[#F3EFE8] px-3.5 py-1 text-xs font-medium text-[#1B3B2B]"
                        >
                          {dest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price Card */}
                <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#1B3B2B] p-6 sm:p-8 text-[#FAF9F6]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5CFA3]">
                      Estimated Investment
                    </p>
                    <div className="mt-3 font-editorial text-4xl sm:text-5xl text-[#FAF9F6] tabular-nums leading-tight">
                      {activePreset.totalRange}
                    </div>
                    <p className="mt-1 text-xs text-[#FAF9F6]/70">
                      Total estimated budget (excl. GST)
                    </p>

                    <div className="mt-6 border-t border-white/15 pt-5">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/70">
                        Per Person Range
                      </div>
                      <div className="mt-1 font-editorial text-3xl text-[#E5CFA3] tabular-nums">
                        {activePreset.perPersonRange}
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-[#FAF9F6]/65">
                      {activePreset.note}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSendEstimate(
                        activePreset.eventType,
                        `Quick Estimate preset: ${activePreset.title} (${activePreset.totalRange}, ${activePreset.perPersonRange}/person). Interested in ${activePreset.recommendedDestinations.join(", ")}.`
                      )
                    }
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E5CFA3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#132B1F] transition hover:bg-[#FAF9F6] cursor-pointer"
                  >
                    Turn this into a proposal
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Sliders */}
              <div className="lg:col-span-7 space-y-8">
                {/* Team Size */}
                <div>
                  <div className="flex items-baseline justify-between mb-3">
                    <label
                      htmlFor="team-size-slider"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-[#57534E]"
                    >
                      Team Size
                    </label>
                    <span className="font-editorial text-3xl text-[#1B3B2B] tabular-nums">
                      {teamSize} guests
                    </span>
                  </div>
                  <input
                    id="team-size-slider"
                    type="range"
                    min={10}
                    max={300}
                    step={5}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="editorial-range w-full"
                  />
                  <div className="mt-2 flex justify-between text-[11px] text-[#57534E]">
                    <span>10</span>
                    <span>100</span>
                    <span>200</span>
                    <span>300</span>
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <div className="flex items-baseline justify-between mb-3">
                    <label
                      htmlFor="duration-slider"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-[#57534E]"
                    >
                      Duration
                    </label>
                    <span className="font-editorial text-3xl text-[#1B3B2B] tabular-nums">
                      {duration} {duration === 1 ? "day" : "days"}
                    </span>
                  </div>
                  <input
                    id="duration-slider"
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="editorial-range w-full"
                  />
                  <div className="mt-2 flex justify-between text-[11px] text-[#57534E]">
                    <span>1 day</span>
                    <span>3 days</span>
                    <span>5 days</span>
                    <span>7 days</span>
                  </div>
                </div>

                {/* Tier Selection */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#57534E] mb-3">
                    Hospitality Tier
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(TIER_CONFIG) as TierKey[]).map((key) => {
                      const active = tier === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTier(key)}
                          className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                            active
                              ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#FAF9F6]"
                              : "border-[#E4DDD0] bg-[#F3EFE8]/60 text-[#1A1A1A] hover:border-[#1B3B2B]/50"
                          }`}
                        >
                          <div className="text-sm font-semibold">{key}</div>
                          <div
                            className={`mt-1 text-[11px] ${
                              active ? "text-[#E5CFA3]" : "text-[#57534E]"
                            }`}
                          >
                            {TIER_CONFIG[key].label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dynamic Estimate Output */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#1B3B2B] p-6 sm:p-8 text-[#FAF9F6]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5CFA3]">
                    Tailored ₹ Estimate · {tier}
                  </p>
                  <div className="mt-3 font-editorial text-4xl sm:text-5xl text-[#FAF9F6] tabular-nums leading-tight">
                    {formatINR(calc.totalLow)} – {formatINR(calc.totalHigh)}
                  </div>
                  <p className="mt-1 text-xs text-[#FAF9F6]/70">
                    For {teamSize} guests over {duration}{" "}
                    {duration === 1 ? "day" : "days"} (excl. GST)
                  </p>

                  <div className="mt-6 border-t border-white/15 pt-5">
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/70">
                      Estimated Per Person
                    </div>
                    <div className="mt-1 font-editorial text-3xl text-[#E5CFA3] tabular-nums">
                      ₹{calc.ppLow.toLocaleString("en-IN")} – ₹
                      {calc.ppHigh.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#FAF9F6]/75">
                    {calc.cfg.desc}
                    {tier === "International"
                      ? " Includes indicative round-trip economy airfare allowance."
                      : " Domestic airfare excluded."}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {calc.cfg.destinations.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] text-[#FAF9F6]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSendEstimate(
                      calc.cfg.eventType,
                      `Manual Calculator estimate: ${teamSize} guests, ${duration} days, ${tier} tier. Budget range: ${formatINR(calc.totalLow)} – ${formatINR(calc.totalHigh)} (₹${calc.ppLow.toLocaleString("en-IN")}–₹${calc.ppHigh.toLocaleString("en-IN")}/person).`
                    )
                  }
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E5CFA3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#132B1F] transition hover:bg-[#FAF9F6] cursor-pointer"
                >
                  Send estimate to proposal form
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
