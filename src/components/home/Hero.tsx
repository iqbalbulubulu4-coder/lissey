"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { site, videos, examCta } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollToId } from "@/lib/lenis-instance";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set("[data-hero]", { opacity: 1, y: 0 });
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      // Entrance animasiyası
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.18 });
      tl.to("[data-hero='fade']", { opacity: 1, duration: 1.2, stagger: 0.14 }, 0)
        .to(
          "[data-hero='up']",
          { opacity: 1, y: 0, duration: 1.25, stagger: 0.16 },
          0.12,
        );

      // Video parallax
      const video = videoRef.current;
      if (video) {
        gsap.to(video, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Mübariz Liseyi"
      className="hero-fallback noise relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-paper"
    >
      {/* Fon video — render-i bloklamır, yükləndikcə açılır */}
      <div className="absolute inset-0" aria-hidden="true">
        {!videoFailed && (
          <video
            ref={videoRef}
            className="h-full w-full scale-105 object-cover"
            src={videos.hero}
            poster="/poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
            onError={() => setVideoFailed(true)}
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,17,23,0.62)_0%,rgba(11,17,23,0.28)_42%,rgba(11,17,23,0.88)_100%)]" />
      </div>

      <div className="shell relative z-10 pb-16 pt-36 md:pb-24">
        <p data-hero="fade" className="eyebrow text-gold-3">
          {site.founded}-cu ildən etibarən · Azərbaycan
        </p>

        <h1 className="h-hero display mt-7">
          <span className="sr-only">
            {site.nameUpper} — {site.headline}
          </span>
          <span aria-hidden="true" data-hero="up" className="block">
            MÜBARİZ
          </span>
          <span aria-hidden="true" data-hero="up" className="block text-gold-3">
            LİSEYİ
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-9 border-t border-white/15 pt-9 lg:flex-row lg:items-end lg:justify-between">
          <p
            data-hero="up"
            className="display max-w-2xl text-[clamp(1.35rem,2.6vw,2.15rem)] leading-[1.25] text-paper/90"
          >
            {site.headline}
          </p>

          <div data-hero="up" className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollToId("haqqimizda")}
              className="btn btn--gold"
            >
              Haqqımızda
              <ArrowRight size={15} className="btn__icon" aria-hidden="true" />
            </button>
            <Link href={examCta.href} className="btn btn--ghost">
              {examCta.label}
            </Link>
          </div>
        </div>

        <div
          data-hero="fade"
          className="mt-12 flex items-end justify-between gap-6"
          aria-hidden="true"
        >
          <span className="scroll-cue" />
          <span className="text-[0.66rem] tracking-[0.3em] text-paper/60 uppercase">
            Aşağı sürüşdürün
            <ChevronDown size={13} className="ml-2 inline animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
