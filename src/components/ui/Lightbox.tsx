"use client";

import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { startScroll, stopScroll } from "@/lib/lenis-instance";

export type LightboxImage = { src: string; alt: string };

type LightboxProps = {
  images: LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  label?: string;
};

/** Şəkil qalereyası — klaviatura (Esc / ox düymələri) dəstəyi ilə. */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
  label = "Şəkil qalereyası",
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const current = images[Math.min(index, Math.max(count - 1, 0))];

  useEffect(() => {
    stopScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % count);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [index, count, onIndexChange, onClose]);

  if (!current) return null;

  return (
    <div
      className="overlay z-130"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="overlay__close"
        aria-label="Bağla"
      >
        <X size={19} aria-hidden="true" />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => onIndexChange((index - 1 + count) % count)}
            aria-label="Əvvəlki şəkil"
            className="absolute top-1/2 left-3 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-ink/60 text-paper transition hover:bg-gold-2 hover:text-ink sm:left-6"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onIndexChange((index + 1) % count)}
            aria-label="Növbəti şəkil"
            className="absolute top-1/2 right-3 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-ink/60 text-paper transition hover:bg-gold-2 hover:text-ink sm:right-6"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>
      )}

      <figure className="flex max-h-full flex-col items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element -- tam ölçüdə dinamik nəticə şəkilləri */}
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="lightbox-img max-h-[78vh] max-w-[94vw] rounded-md object-contain shadow-2xl"
        />
        <figcaption className="text-xs tracking-[0.22em] text-paper/75 uppercase">
          {current.alt}
          {count > 1 && (
            <span className="ml-3 text-gold-3">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
