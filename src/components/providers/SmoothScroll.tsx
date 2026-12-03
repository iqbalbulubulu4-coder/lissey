"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { setLenis, getLenis, scrollToId } from "@/lib/lenis-instance";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Yumuşaq sürüşmə (Lenis) + GSAP ScrollTrigger inteqrasiyası.
 * Marşrut dəyişdikdən sonra Lenis-i native scroll vəziyyətinə sinxronlayır
 * və `#çapa` linklərini yumuşaq şəkildə həll edir.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      anchors: false,
    });
    setLenis(lenis);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    // Marşrut dəyişikliyindən sonra: Lenis-i sinxronla + çapa sürüş.
    const sync = () => {
      const l = getLenis();
      if (l) l.scrollTo(window.scrollY, { immediate: true, force: true });
    };

    const raf = requestAnimationFrame(sync);
    const later = window.setTimeout(sync, 180);

    const hash = window.location.hash.replace(/^#/, "");
    const hashTimer = hash
      ? window.setTimeout(() => scrollToId(hash), 120)
      : null;

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(later);
      if (hashTimer) window.clearTimeout(hashTimer);
    };
  }, [pathname]);

  return <>{children}</>;
}
