"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { DESTINATIONS, SERVICES } from "@/data/navmi";
import type { Destination, EventTypeOption } from "@/types/navmi";

interface NavbarProps {
  onSelectProposal: (eventType?: EventTypeOption, note?: string) => void;
  onOpenDestination: (dest: Destination) => void;
}

export function Navbar({ onSelectProposal, onOpenDestination }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<
    "services" | "destinations" | null
  >(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 48);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.max(0, Math.min(1, y / maxScroll)));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    setActiveDropdown(null);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-transparent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "pt-3 sm:pt-4" : "pt-0"
        }`}
      >
        <div
          className={`relative mx-auto flex items-center justify-between max-w-7xl px-5 sm:px-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? "w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] rounded-full border border-[#E4DDD0]/90 bg-[#FAF9F6]/90 py-2.5 text-[#1A1A1A] backdrop-blur-xl shadow-[0_14px_40px_rgba(27,59,43,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]"
              : "w-full rounded-none border border-transparent bg-transparent py-5 text-[#FAF9F6]"
          }`}
        >
          {/* Thin Scroll Progress Bar inside Floating Pill */}
          {scrolled && (
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E4DDD0]/50">
                <div
                  className="h-full rounded-full transition-[width] duration-150 ease-out"
                  style={{
                    width: `${scrollProgress * 100}%`,
                    background:
                      "linear-gradient(90deg, #1B3B2B 0%, #B58E52 55%, #D4B886 100%)",
                  }}
                />
              </div>
            </div>
          )}
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("top")}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Navmi Home"
          >
            <span
              className={`animate-brand-pulse flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105 ${
                scrolled
                  ? "border-[#1B3B2B]/25 bg-[#1B3B2B] text-[#FAF9F6]"
                  : "border-[#FAF9F6]/40 bg-[#FAF9F6]/10 text-[#FAF9F6] backdrop-blur-xs"
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:rotate-6"
              >
                <path
                  d="M4 19V5L14 19V5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="19" cy="7" r="2.2" fill="#D4B886" />
              </svg>
            </span>
            <div className="flex flex-col items-start leading-none">
              <span
                className={`font-editorial tracking-[0.02em] leading-none transition-all duration-300 group-hover:opacity-85 ${
                  scrolled ? "text-[25px]" : "text-[28px]"
                }`}
              >
                Navmi
              </span>
              <span
                className={`animate-brand-subtitle text-[9px] uppercase tracking-[0.24em] mt-0.5 transition-colors duration-300 ${
                  scrolled
                    ? "text-[#9A5B3F]"
                    : "text-[#E5CFA3]"
                }`}
              >
                Retreat &amp; Wellness
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-[0.02em]"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => scrollTo("works")}
              className="hover:opacity-75 transition-opacity cursor-pointer"
            >
              Selected Works
            </button>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => scrollTo("services")}
                className="flex items-center gap-1 hover:opacity-75 transition-opacity cursor-pointer py-2"
                aria-expanded={activeDropdown === "services"}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeDropdown === "services" && (
                <div className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] p-3 text-[#1A1A1A] shadow-xl">
                    <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#9A5B3F] font-semibold">
                      What We Curate
                    </div>
                    <div className="grid grid-cols-1 gap-0.5 mt-1">
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setActiveDropdown(null);
                            scrollTo("services");
                          }}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[#F3EFE8] cursor-pointer"
                        >
                          <span className="mt-0.5 text-[11px] font-semibold tabular-nums text-[#B58E52]">
                            {svc.number}
                          </span>
                          <div>
                            <div className="text-[13px] font-semibold text-[#1A1A1A] group-hover:text-[#1B3B2B]">
                              {svc.title}
                            </div>
                            <div className="text-[11px] text-[#57534E]">
                              {svc.tagline}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("destinations")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => scrollTo("destinations")}
                className="flex items-center gap-1 hover:opacity-75 transition-opacity cursor-pointer py-2"
                aria-expanded={activeDropdown === "destinations"}
              >
                Destinations
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeDropdown === "destinations" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeDropdown === "destinations" && (
                <div className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] p-3 text-[#1A1A1A] shadow-xl">
                    <div className="px-3 py-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#9A5B3F] font-semibold">
                      <span>Curated Locales</span>
                      <span className="text-[#57534E]">Click to browse stays</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                      {DESTINATIONS.map((dest) => (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => {
                            setActiveDropdown(null);
                            onOpenDestination(dest);
                          }}
                          className="group flex items-center gap-2.5 rounded-xl p-2 text-left transition hover:bg-[#F3EFE8] cursor-pointer"
                        >
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="h-10 w-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold text-[#1A1A1A] group-hover:text-[#1B3B2B] truncate">
                              {dest.name}
                            </div>
                            <div className="text-[11px] text-[#57534E]">
                              {dest.picksCount} picks
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollTo("planner")}
              className="hover:opacity-75 transition-opacity cursor-pointer"
            >
              Budget Planner
            </button>
            <button
              type="button"
              onClick={() => scrollTo("faq")}
              className="hover:opacity-75 transition-opacity cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectProposal()}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${
                scrolled
                  ? "bg-[#1B3B2B] px-4 py-2 text-[12.5px] text-[#FAF9F6] hover:bg-[#132B1F] shadow-sm"
                  : "bg-[#FAF9F6] px-5 py-2.5 text-[13px] text-[#1B3B2B] hover:bg-[#F3EFE8]"
              }`}
            >
              Get a Proposal
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${
                scrolled
                  ? "border-[#E4DDD0] text-[#1A1A1A]"
                  : "border-[#FAF9F6]/40 text-[#FAF9F6]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="absolute inset-0 bg-[#0D1A13]/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-drawer-in relative ml-auto flex h-full w-full max-w-sm flex-col bg-[#FAF9F6] text-[#1A1A1A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4DDD0] px-6 py-5">
              <span className="font-editorial text-3xl text-[#1B3B2B]">
                Navmi
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DDD0] text-[#1A1A1A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="flex flex-col gap-1">
                {[
                  { label: "How It Works", id: "process" },
                  { label: "Selected Works", id: "works" },
                  { label: "Field Glimpses", id: "glimpses" },
                  { label: "Services", id: "services" },
                  { label: "Pick Your Format", id: "formats" },
                  { label: "Curated Locales", id: "destinations" },
                  { label: "Investment Planner", id: "planner" },
                  { label: "Concierge FAQ", id: "faq" },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="flex items-center justify-between border-b border-[#E4DDD0]/70 py-3.5 text-left font-editorial text-2xl text-[#1A1A1A] hover:text-[#1B3B2B] cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#B58E52]" />
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#9A5B3F] font-semibold mb-3">
                  Jump to Destination Stays
                </div>
                <div className="flex flex-wrap gap-2">
                  {DESTINATIONS.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenDestination(dest);
                      }}
                      className="rounded-full border border-[#E4DDD0] bg-[#F3EFE8] px-3.5 py-1.5 text-xs font-medium text-[#1B3B2B] cursor-pointer"
                    >
                      {dest.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4DDD0] p-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSelectProposal();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-medium text-[#FAF9F6] hover:bg-[#132B1F] cursor-pointer"
              >
                Get a Proposal
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
