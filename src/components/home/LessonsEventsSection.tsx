"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { videos } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { stopScroll, startScroll } from "@/lib/lenis-instance";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Block = { id: string; index: string; title: string; src: string; hint: string };

const blocks: Block[] = [
  {
    id: "derlerimiz",
    index: "02",
    title: "Dərslərimiz",
    src: videos.lessons,
    hint: "Videoya baxmaq üçün kartın üzərinə klikləyin.",
  },
  {
    id: "tedbirlerimiz",
    index: "03",
    title: "Tədbirlərimiz",
    src: videos.events,
    hint: "Videoya baxmaq üçün kartın üzərinə klikləyin.",
  },
];

/* ------------------------------ Video modal ------------------------------- */

function VideoModal({
  src,
  title,
  onClose,
}: {
  src: string;
  title: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    stopScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [onClose]);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} videosu`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="overlay__panel relative w-full max-w-5xl">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="overlay__close"
          aria-label="Video bağla"
        >
          <X size={19} aria-hidden="true" />
        </button>
        <div className="aspect-video overflow-hidden rounded-lg bg-black shadow-2xl">
          <video
            key={src}
            src={src}
            controls
            autoPlay
            playsInline
            className="h-full w-full"
          />
        </div>
        <p className="mt-4 text-center text-sm tracking-[0.16em] text-paper/75 uppercase">
          {title}
        </p>
      </div>
    </div>
  );
}

/* --------------------------- Önizləmə video kartı -------------------------- */

function VideoCard({
  src,
  title,
  onOpen,
}: {
  src: string;
  title: string;
  onOpen: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Kart görünən olanda önizmə avtomatik oynayır, görünməyəndə dayanır.
  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    if (prefersReducedMotion()) {
      video.preload = "metadata";
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(card);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, []);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`${title} videosunu aç`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="video-card aspect-video"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="video-card__shade" />
      <div className="video-card__play">
        <span>
          <Play size={26} fill="currentColor" aria-hidden="true" />
        </span>
      </div>
      <span className="absolute bottom-5 left-6 z-2 text-[0.68rem] tracking-[0.24em] text-paper/85 uppercase">
        İzlə
      </span>
    </div>
  );
}

/* -------------------------------- Bölmə ---------------------------------- */

export function LessonsEventsSection() {
  const [active, setActive] = useState<{ src: string; title: string } | null>(null);

  return (
    <section className="section border-t border-ink/10 bg-paper-2/45">
      <div className="shell space-y-20 md:space-y-28">
        {blocks.map((block, i) => (
          <div
            key={block.id}
            id={block.id}
            className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14"
          >
            <Reveal
              className={cn("lg:col-span-4", i === 1 && "lg:order-2 lg:col-start-9")}
            >
              <span className="eyebrow text-gold">{block.index}</span>
              <SplitHeading text={block.title} className="display h2 mt-5" />
              <p className="lede mt-5 max-w-sm">{block.hint}</p>
              <button
                type="button"
                onClick={() => setActive({ src: block.src, title: block.title })}
                className="btn btn--solid mt-8"
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Videoya bax
              </button>
            </Reveal>

            <Reveal
              delay={0.1}
              className={cn("lg:col-span-8", i === 1 && "lg:order-1 lg:col-start-1 lg:row-start-1")}
            >
              <VideoCard
                src={block.src}
                title={block.title}
                onOpen={() => setActive({ src: block.src, title: block.title })}
              />
            </Reveal>
          </div>
        ))}
      </div>

      {active && (
        <VideoModal
          src={active.src}
          title={active.title}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}
