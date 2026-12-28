"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  DESTINATIONS,
  EVENT_TYPE_OPTIONS,
  SERVICES,
  WHATSAPP_NUMBER,
} from "@/data/navmi";
import type { Destination, EventTypeOption } from "@/types/navmi";

interface ProposalAndFooterProps {
  selectedEventType: EventTypeOption;
  onChangeEventType: (val: EventTypeOption) => void;
  notes: string;
  onChangeNotes: (val: string) => void;
  submitted: boolean;
  onChangeSubmitted: (val: boolean) => void;
  onOpenDestination: (dest: Destination) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  company?: string;
}

export function ProposalAndFooter({
  selectedEventType,
  onChangeEventType,
  notes,
  onChangeNotes,
  submitted,
  onChangeSubmitted,
  onOpenDestination,
}: ProposalAndFooterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please share your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 10) {
      next.whatsapp = "Please enter a valid 10-digit WhatsApp number.";
    }
    if (!company.trim()) {
      next.company = "Please tell us your company name.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onChangeSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Navmi team! I'm interested in planning a ${selectedEventType}${
      company ? ` for ${company}` : ""
    }. ${notes ? `Details: ${notes}` : ""}`
  )}`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Proposal Form Section */}
      <section
        id="proposal"
        className="bg-[#1B3B2B] py-20 lg:py-28 text-[#FAF9F6]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
                Proposal Desk
              </p>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#FAF9F6]">
                Let&apos;s plan your{" "}
                <em className="italic text-[#E5CFA3]">next chapter.</em>
              </h2>
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#FAF9F6]/78">
                Share a rough sketch of dates, headcount, and energy. A senior
                Navmi producer will reply within one business day with three
                hand-picked property pairings and an honest cost sheet.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-7 text-sm text-[#FAF9F6]/85">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#E5CFA3]" />
                  <span>hello@navmiretreats.in</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#E5CFA3]" />
                  <span>+91 98450 01928</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#E5CFA3]" />
                  <span>Bengaluru · Kochi · Chennai · Goa</span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#E5CFA3]/60 bg-[#FAF9F6]/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5CFA3] transition hover:bg-[#E5CFA3] hover:text-[#132B1F]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E4DDD0]/20 bg-[#FAF9F6] p-6 sm:p-10 text-[#1A1A1A] shadow-2xl">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1B3B2B] text-[#E5CFA3]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
                      Brief Received
                    </p>
                    <h3 className="font-editorial text-4xl text-[#1A1A1A]">
                      Thank you, {name.split(" ")[0]}.
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#57534E]">
                      We&apos;ve logged your{" "}
                      <strong className="text-[#1B3B2B]">
                        {selectedEventType}
                      </strong>{" "}
                      inquiry for{" "}
                      <strong className="text-[#1B3B2B]">{company}</strong>. Our
                      proposal desk will write to{" "}
                      <strong className="text-[#1B3B2B]">{email}</strong> and
                      share quick venue moods on WhatsApp within 24 hours.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#132B1F]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Fast-track on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          onChangeSubmitted(false);
                          setName("");
                          setEmail("");
                          setWhatsapp("");
                          setCompany("");
                          onChangeNotes("");
                          setErrors({});
                        }}
                        className="rounded-full border border-[#E4DDD0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] hover:text-[#1A1A1A] cursor-pointer"
                      >
                        Submit another brief
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="proposal-name"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="proposal-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name)
                              setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="e.g. Rohan Deshmukh"
                          className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-[#9A5B3F]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="proposal-email"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                        >
                          Work Email *
                        </label>
                        <input
                          id="proposal-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email)
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
                          }}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#9A5B3F]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="proposal-whatsapp"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                        >
                          WhatsApp Number *
                        </label>
                        <input
                          id="proposal-whatsapp"
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            if (errors.whatsapp)
                              setErrors((prev) => ({
                                ...prev,
                                whatsapp: undefined,
                              }));
                          }}
                          placeholder="+91 98450 00000"
                          className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                        />
                        {errors.whatsapp && (
                          <p className="mt-1 text-xs text-[#9A5B3F]">
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="proposal-company"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                        >
                          Company *
                        </label>
                        <input
                          id="proposal-company"
                          type="text"
                          value={company}
                          onChange={(e) => {
                            setCompany(e.target.value);
                            if (errors.company)
                              setErrors((prev) => ({
                                ...prev,
                                company: undefined,
                              }));
                          }}
                          placeholder="e.g. Kaveri Pay"
                          className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                        />
                        {errors.company && (
                          <p className="mt-1 text-xs text-[#9A5B3F]">
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-event-type"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                      >
                        Event Type
                      </label>
                      <select
                        id="proposal-event-type"
                        value={selectedEventType}
                        onChange={(e) =>
                          onChangeEventType(e.target.value as EventTypeOption)
                        }
                        className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                      >
                        {EVENT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-notes"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1.5"
                      >
                        Dates, Headcount &amp; Notes
                      </label>
                      <textarea
                        id="proposal-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => onChangeNotes(e.target.value)}
                        placeholder="Share preferred month, approximate team size, departure cities, or anything special you're imagining..."
                        className="w-full resize-none rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                      />
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition hover:bg-[#132B1F] cursor-pointer"
                      >
                        Request Curated Proposal
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <span className="text-[11px] text-[#57534E]">
                        Avg. response time: under 4 business hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Column Editorial Footer */}
      <footer className="bg-[#132B1F] text-[#FAF9F6] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5CFA3]/40 bg-[#1B3B2B]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 19V5L14 19V5"
                      stroke="#FAF9F6"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="19" cy="7" r="2.2" fill="#D4B886" />
                  </svg>
                </span>
                <span className="font-editorial text-3xl text-[#FAF9F6]">
                  Navmi
                </span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-[#FAF9F6]/68">
                A hospitality-first corporate offsite house crafting calm,
                thoughtful retreats across India and the Andaman coast.
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5CFA3]">
                Bengaluru · Kochi · Chennai · Goa
              </p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5CFA3] mb-4">
                Navigate
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FAF9F6]/75">
                {[
                  { label: "How It Works", id: "process" },
                  { label: "Selected Works", id: "works" },
                  { label: "Field Glimpses", id: "glimpses" },
                  { label: "Voices", id: "voices" },
                  { label: "Investment Planner", id: "planner" },
                  { label: "FAQ", id: "faq" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5CFA3] mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FAF9F6]/75">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo("services")}
                      className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5CFA3] mb-4">
                Curated Locales
              </h4>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#FAF9F6]/75">
                {DESTINATIONS.map((dest) => (
                  <li key={dest.id}>
                    <button
                      type="button"
                      onClick={() => onOpenDestination(dest)}
                      className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      {dest.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/55 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Navmi Experiences Pvt. Ltd. All rights reserved.</span>
            <span>Crafted for teams that value time together.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
