"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site, aboutBlocks } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { prefersReducedMotion } from "@/lib/motion";

export function AboutSection() {
  const yearRef = useRef<HTMLSpanElement>(null);
  const statRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = yearRef.current;
    const trigger = statRef.current;
    if (!el || !trigger || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const counter = { value: 2000 };
    const tween = gsap.to(counter, {
      value: site.founded,
      duration: 1.6,
      ease: "power2.out",
      paused: true,
      onUpdate: () => {
        el.textContent = String(Math.round(counter.value));
      },
      onComplete: () => {
        el.textContent = String(site.founded);
      },
      scrollTrigger: {
        trigger,
        start: "top 88%",
        once: true,
        onEnter: () => tween.play(),
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="haqqimizda" className="section">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-0">
          {/* Sol sütun — bəyanat */}
          <div className="lg:col-span-5 lg:pr-12">
            <Reveal>
              <span className="eyebrow text-gold">01 — Haqqımızda</span>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="display mt-7 text-[clamp(1.45rem,2.5vw,2.1rem)] leading-[1.3]">
                {site.aboutIntro}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-12 border-t border-ink/14 pt-9">
              <div ref={statRef}>
                <div className="stat-number">
                  <span ref={yearRef}>{site.founded}</span>
                </div>
                <span className="eyebrow eyebrow--plain mt-4 block text-slate">
                  fəaliyyətə başlama ili
                </span>
              </div>
            </Reveal>
          </div>

          {/* Sağ sütun — üç məzmun bloku */}
          <div className="lg:col-span-7 lg:border-l lg:border-ink/14 lg:pl-12">
            {aboutBlocks.map((block, i) => (
              <Reveal
                key={block.index}
                delay={i * 0.08}
                className="group border-t border-ink/14 py-9 first:border-t-0 first:pt-0"
              >
                <article className="grid grid-cols-[auto_1fr] gap-5 transition-transform duration-500 group-hover:translate-x-1.5 sm:gap-7">
                  <span className="num-index pt-1.5">{block.index}</span>
                  <div>
                    <h3 className="display text-[clamp(1.2rem,1.9vw,1.55rem)] tracking-wide">
                      {block.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.75] text-slate">
                      {block.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
