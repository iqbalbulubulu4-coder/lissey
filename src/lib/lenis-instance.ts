import type Lenis from "lenis";

/**
 * Global Lenis instansası — navbar, mobil menyu və səs-küysüz
 * çoxsəhifəli naviqasiya tərəfindən istifadə olunur.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** İsti xətti dayandırır (modal/menyu açılanda). */
export function stopScroll(): void {
  lenis?.stop();
  if (typeof document !== "undefined") {
    document.documentElement.classList.add("is-locked");
  }
}

/** İsti xətti bərpa edir. */
export function startScroll(): void {
  lenis?.start();
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("is-locked");
  }
}

/**
 * Verilmiş id-ya elementə yumuşaq sürüşdürür.
 * Lenis yoxdursa native `scrollIntoView`-a keçir.
 */
export function scrollToId(id: string, offset = 88): void {
  if (typeof document === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset: -offset, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

/** Səhifənin yuxarısına qayıt (footer düyməsi üçün). */
export function scrollToTop(): void {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
