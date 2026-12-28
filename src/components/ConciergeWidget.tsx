"use client";

import React, { useState } from "react";
import { ArrowRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/navmi";

interface ConciergeWidgetProps {
  onJumpToProposal: (note?: string) => void;
}

interface ChatMsg {
  sender: "navmi" | "user";
  text: string;
}

const QUICK_REPLIES = [
  {
    label: "Best places for 50 people?",
    reply:
      "For 50 guests, Coorg, Wayanad, and Pondicherry shine — full boutique buyouts with easy airport access start around ₹24,000/person for 3 days.",
  },
  {
    label: "How fast can we plan?",
    reply:
      "Our ideal window is 6–10 weeks, though our production desk has turned around memorable domestic retreats in as little as 3 weeks.",
  },
  {
    label: "Share sample pricing",
    reply:
      "Domestic offsites typically sit between ₹14,000–₹35,000 per person for 2–3 nights. Use our Investment Planner above for an instant ₹ estimate!",
  },
];

export function ConciergeWidget({ onJumpToProposal }: ConciergeWidgetProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: "navmi",
      text: "Namaste! I'm the Navmi Concierge. Planning an offsite, leadership retreat, or workation? Ask me anything.",
    },
  ]);

  const sendMessage = (text: string, cannedReply?: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply =
      cannedReply ??
      "Thank you! I've noted that. Would you like me to pass this straight into the Proposal Desk or open WhatsApp with our lead producer?";
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "navmi", text: reply },
    ]);
    setDraft("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          className="animate-modal-in w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-3xl border border-[#E4DDD0] bg-[#FAF9F6] shadow-[0_22px_60px_rgba(13,26,19,0.28)]"
          role="dialog"
          aria-label="Navmi Concierge chat"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#1B3B2B] px-5 py-4 text-[#FAF9F6]">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5CFA3]/20 text-[#E5CFA3]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <div className="font-editorial text-xl leading-none">
                  Navmi Concierge
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-[#FAF9F6]/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Replies quickly during IST hours
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close concierge widget"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#FAF9F6]/80 hover:bg-white/10 hover:text-[#FAF9F6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-64 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#1B3B2B] text-[#FAF9F6] rounded-br-sm"
                      : "bg-[#F3EFE8] text-[#1A1A1A] border border-[#E4DDD0] rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  type="button"
                  onClick={() => sendMessage(qr.label, qr.reply)}
                  className="rounded-full border border-[#E4DDD0] bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] cursor-pointer"
                >
                  {qr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input & Handoff */}
          <div className="border-t border-[#E4DDD0] bg-[#FAF9F6] p-3 space-y-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(draft);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about dates, venues, budget..."
                className="flex-1 rounded-full border border-[#E4DDD0] bg-[#F3EFE8]/60 px-4 py-2 text-xs text-[#1A1A1A] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1B3B2B] text-[#FAF9F6] hover:bg-[#132B1F] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between gap-2 px-1">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi Navmi Concierge, I'd love help planning a corporate retreat."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1B3B2B] hover:text-[#9A5B3F]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  const lastUserMsg = [...messages]
                    .reverse()
                    .find((m) => m.sender === "user")?.text;
                  setOpen(false);
                  onJumpToProposal(lastUserMsg);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A5B3F] hover:text-[#1B3B2B] cursor-pointer"
              >
                Open Proposal Desk
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close concierge chat" : "Open Navmi Concierge"}
        className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#1B3B2B] px-5 text-[#FAF9F6] shadow-[0_14px_34px_rgba(19,43,31,0.35)] border border-[#E5CFA3]/30 transition hover:bg-[#132B1F] cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5 text-[#E5CFA3]" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5 text-[#E5CFA3]" />
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.14em]">
              Concierge
            </span>
          </>
        )}
      </button>
    </div>
  );
}
