"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/navmi";

export function PhotoGallery() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const slide = (dir: "left" | "right") => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? 0
            : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx]);

  const activePhoto =
    lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <section className="bg-[#F3EFE8] py-20 lg:py-24 border-t border-[#E4DDD0]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A5B3F]">
              From The Archive
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#1A1A1A]">
              Texture, light &amp;{" "}
              <em className="italic text-[#1B3B2B]">shared tables.</em>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slide("left")}
              aria-label="Scroll gallery left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B3B2B]/25 bg-[#FAF9F6] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF9F6] transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide("right")}
              aria-label="Scroll gallery right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B3B2B]/25 bg-[#FAF9F6] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF9F6] transition cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={stripRef}
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative h-72 w-[78vw] sm:h-80 sm:w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E4DDD0] text-left cursor-pointer"
              aria-label={`Open photo: ${photo.caption}`}
            >
              <img
                src={photo.image}
                alt={photo.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/80 via-transparent to-transparent" />
              <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF9F6]/85 text-[#1B3B2B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-4 left-4 right-4 text-[#FAF9F6]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5CFA3]">
                  {photo.location} · {photo.tag}
                </div>
                <div className="mt-1 text-sm font-medium leading-snug">
                  {photo.caption}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1510]/95 p-4 sm:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF9F6] hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative flex w-full max-w-5xl items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_PHOTOS.length) %
                    GALLERY_PHOTOS.length
                )
              }
              aria-label="Previous photo"
              className="hidden sm:inline-flex mr-4 h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF9F6] hover:bg-white/15 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="animate-modal-in w-full max-w-4xl">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.caption}
                  className="max-h-[70vh] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[#FAF9F6]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#E5CFA3]">
                    {activePhoto.location} · {activePhoto.tag}
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base">
                    {activePhoto.caption}
                  </p>
                </div>
                <span className="font-editorial text-2xl text-[#E5CFA3] tabular-nums">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_PHOTOS.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FAF9F6]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FAF9F6]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)
              }
              aria-label="Next photo"
              className="hidden sm:inline-flex ml-4 h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF9F6] hover:bg-white/15 cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
