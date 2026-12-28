"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { EVENT_TYPE_OPTIONS, WHATSAPP_NUMBER } from "@/data/navmi";
import type { EventTypeOption } from "@/types/navmi";
import { OverlayModal } from "./OverlayModal";

interface InquiryPopupModalProps {
  selectedEventType: EventTypeOption;
  onChangeEventType: (val: EventTypeOption) => void;
}

interface PopupErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
}

const POPUP_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80";

export function InquiryPopupModal({
  selectedEventType,
  onChangeEventType,
}: InquiryPopupModalProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [groupSize, setGroupSize] = useState("");
  const [errors, setErrors] = useState<PopupErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 700);
    return () => window.clearTimeout(timer);
  }, []);

  const validate = (): boolean => {
    const next: PopupErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email.";
    }
    if (whatsapp.replace(/\D/g, "").length < 10) {
      next.whatsapp = "Enter a valid 10-digit WhatsApp number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Navmi! I'd love a curated proposal for a ${selectedEventType}${
      groupSize ? ` (${groupSize} guests)` : ""
    }.`
  )}`;

  return (
    <OverlayModal
      open={open}
      onClose={() => setOpen(false)}
      title="Plan your retreat with Navmi"
      maxWidthClass="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left editorial image panel */}
        <div className="relative md:col-span-5 min-h-[160px] md:min-h-[460px] overflow-hidden bg-[#132B1F]">
          <img
            src={POPUP_IMAGE}
            alt="Luxury resort retreat pool at twilight"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(19,43,31,0.45) 0%, rgba(19,43,31,0.92) 100%)",
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-6 text-[#FAF9F6]">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5CFA3]">
              <Sparkles className="h-3 w-3" />
              Navmi · Retreat &amp; Wellness
            </div>
            <h3 className="mt-2 font-editorial text-3xl sm:text-[34px] leading-[1.06] text-[#FAF9F6]">
              Your next offsite,{" "}
              <em className="italic font-normal text-[#E5CFA3]">
                effortlessly curated.
              </em>
            </h3>
            <p className="mt-2.5 hidden md:block text-xs leading-relaxed text-[#FAF9F6]/80">
              Share a quick brief and receive three hand-picked property
              pairings with transparent costing within 48 hours.
            </p>
            <div className="mt-4 hidden md:flex flex-wrap gap-x-3 gap-y-1 border-t border-white/15 pt-3 text-[10.5px] text-[#E5CFA3]/90">
              <span>200+ companies</span>
              <span>•</span>
              <span>4.9★ rated</span>
              <span>•</span>
              <span>Pan-India &amp; abroad</span>
            </div>
          </div>
        </div>

        {/* Right inquiry form */}
        <div className="md:col-span-7 p-6 sm:p-8 bg-[#FAF9F6] text-[#1A1A1A]">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1B3B2B] text-[#E5CFA3]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
                Inquiry Received
              </p>
              <h4 className="mt-1.5 font-editorial text-3xl text-[#1A1A1A]">
                Thank you, {name.split(" ")[0]}.
              </h4>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
                Our producer will reach out to{" "}
                <strong className="text-[#1B3B2B]">{email}</strong> with tailored{" "}
                <strong className="text-[#1B3B2B]">{selectedEventType}</strong>{" "}
                ideas within 24 hours.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] hover:bg-[#132B1F]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#E4DDD0] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] hover:text-[#1A1A1A] cursor-pointer"
                >
                  Explore Site
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
                Quick Inquiry
              </p>
              <h4 className="mt-1 font-editorial text-3xl text-[#1A1A1A] leading-tight">
                Tell us about your team.
              </h4>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="popup-name"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="popup-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Ananya Nair"
                    className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                  />
                  {errors.name && (
                    <p className="mt-1 text-[11px] text-[#9A5B3F]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="popup-email"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1"
                  >
                    Work Email *
                  </label>
                  <input
                    id="popup-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#9A5B3F]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="popup-whatsapp"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1"
                    >
                      WhatsApp *
                    </label>
                    <input
                      id="popup-whatsapp"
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
                      className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-[11px] text-[#9A5B3F]">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="popup-size"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1"
                    >
                      Team Size
                    </label>
                    <input
                      id="popup-size"
                      type="text"
                      value={groupSize}
                      onChange={(e) => setGroupSize(e.target.value)}
                      placeholder="e.g. 50 guests"
                      className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="popup-event-type"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-1"
                  >
                    Event Type
                  </label>
                  <select
                    id="popup-event-type"
                    value={selectedEventType}
                    onChange={(e) =>
                      onChangeEventType(e.target.value as EventTypeOption)
                    }
                    className="w-full rounded-xl border border-[#E4DDD0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/10"
                  >
                    {EVENT_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition hover:bg-[#132B1F] cursor-pointer"
                >
                  Get Curated Proposal
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>

              <div className="mt-4 flex items-center justify-between text-[11px]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1B3B2B] hover:text-[#9A5B3F]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-[#57534E] hover:text-[#1A1A1A] cursor-pointer"
                >
                  Maybe later, let me explore
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </OverlayModal>
  );
}
