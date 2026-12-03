"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Gecikmə (sanı) — ardıcıl elementlər üçün stagger effekti. */
  delay?: number;
  /** Yuxarıda görünən element dərhal açılır (yanıp-sönmə yoxdur). */
  threshold?: number;
};

/**
 * Scroll zamanı açılan element qabığı.
 * SSR HTML həmişə görünür; JS qoşulduqdan sonra aşağıda qalan elementlər
 * gizlənir və IntersectionObserver ilə açılır.
 */
export function Reveal({ children, className, delay = 0, threshold = 0.92 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.setAttribute("data-reveal", "visible");
      return;
    }

    if (delay) el.style.setProperty("--reveal-delay", `${delay}s`);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * threshold) {
      // İlk ekranda olan element — animasiyasız dərhal görünür.
      el.setAttribute("data-reveal", "visible");
      return;
    }

    el.setAttribute("data-reveal", "pending");
    el.classList.add("is-arming");
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => el.classList.remove("is-arming")),
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-reveal", "visible");
            io.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [delay, threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
