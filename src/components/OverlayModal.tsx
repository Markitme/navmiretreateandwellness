"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
  dark?: boolean;
}

export function OverlayModal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = "max-w-3xl",
  dark = false,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title || "Dialog"}
    >
      <div
        className="absolute inset-0 bg-[#0D1A13]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div
        className={`animate-modal-in relative z-10 w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${
          dark
            ? "bg-[#132B1F] border-[#2C523E] text-[#FAF9F6]"
            : "bg-[#FAF9F6] border-[#E4DDD0] text-[#1A1A1A]"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className={`absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition cursor-pointer ${
            dark
              ? "bg-[#132B1F]/80 border-white/20 text-[#FAF9F6] hover:bg-white/15"
              : "bg-[#FAF9F6]/90 border-[#E4DDD0] text-[#1A1A1A] hover:bg-[#1B3B2B] hover:text-[#FAF9F6] hover:border-[#1B3B2B]"
          }`}
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function SlideDrawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title || "Drawer"}
    >
      <div
        className="absolute inset-0 bg-[#0D1A13]/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-xl flex-col bg-[#FAF9F6] text-[#1A1A1A] shadow-2xl border-l border-[#E4DDD0]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close drawer"
          className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DDD0] bg-[#FAF9F6]/90 text-[#1A1A1A] transition hover:bg-[#1B3B2B] hover:text-[#FAF9F6] hover:border-[#1B3B2B] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="h-full overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
