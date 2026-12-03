"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type SplitHeadingProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** Hər söz arasındakı gecikmə (sanı). */
  wordDelay?: number;
  threshold?: number;
};

/**
 * Sözlərə bölünmüş, scroll zamanı aşağıdan yuxarı açılan başlıq.
 * SSR-də mətn tam görünür; JS aktivdirsə aşağıda qalan başlıqlar
 * açılır (yuxarıdakılar dərhal görünür — yanıp-sönmə yoxdur).
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  wordDelay = 0.07,
  threshold = 0.92,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.setAttribute("data-split", "visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * threshold) {
      el.setAttribute("data-split", "visible");
      return;
    }

    el.setAttribute("data-split", "pending");
    el.classList.add("is-arming");
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => el.classList.remove("is-arming")),
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-split", "visible");
            io.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [threshold]);

  const words = text.trim().split(/\s+/);
  const content: ReactNode = words.map((word, i) => (
    <span key={`${word}-${i}`} className="split-word">
      <span
        className="split-word__inner"
        style={{ "--word-delay": `${(i * wordDelay).toFixed(3)}s` } as CSSProperties}
      >
        {word}
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));

  const cls = className;
  const asHeading = ref as unknown as React.Ref<HTMLHeadingElement>;
  const asParagraph = ref as unknown as React.Ref<HTMLParagraphElement>;
  const asSpan = ref as unknown as React.Ref<HTMLSpanElement>;

  if (as === "h1") {
    return <h1 ref={asHeading} className={cls}>{content}</h1>;
  }
  if (as === "h3") {
    return <h3 ref={asHeading} className={cls}>{content}</h3>;
  }
  if (as === "p") {
    return <p ref={asParagraph} className={cls}>{content}</p>;
  }
  if (as === "span") {
    return <span ref={asSpan} className={cls}>{content}</span>;
  }
  return <h2 ref={asHeading} className={cls}>{content}</h2>;
}
