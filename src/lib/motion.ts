/** İstifadəçi "azaldılmış hərəkət" seçibsə true qaytarır. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
