"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navItems, examCta, site } from "@/lib/content";
import { scrollToId, scrollToTop, stopScroll, startScroll } from "@/lib/lenis-instance";
import { prefersReducedMotion } from "@/lib/motion";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/lib/cn";

function isAnchorActive(pathname: string, hash: string, href: string): boolean {
  if (!href.includes("#")) return false;
  const [path, itemHash] = href.split("#");
  const cleanPath = path || "/";
  return pathname === cleanPath && hash === `#${itemHash}`;
}

/** `location.hash` üçün xarici store abunəsi (setState effect-lərdən qaçmaq üçün). */
function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export function Navbar() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  // Marşrut dəyişikliyində menyu açıqdırsa render zamanı bağlanır.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  /* --- scroll vəziyyəti + irəliləmə zolağı --- */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);

        if (!prefersReducedMotion()) {
          if (y > 460 && y > lastY + 6) setHidden(true);
          else if (y < lastY - 6 || y <= 460) setHidden(false);
        }

        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --- menyunun kilidi və bağlanması --- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [open]);

  const handleNav = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, href: string) => {
      // Eyni səhifədəki çapa linklər — yumuşaq sürüşdürmə.
      if (href.startsWith("/#")) {
        const [path, id] = href.split("#");
        const cleanPath = path || "/";
        if (pathname === cleanPath) {
          e.preventDefault();
          setOpen(false);
          scrollToId(id);
          window.history.replaceState(null, "", href);
          window.dispatchEvent(new Event("hashchange"));
          return;
        }
        setOpen(false);
        return;
      }

      // Eyni səhifə — yuxarı qayıt.
      if (href === pathname) {
        e.preventDefault();
        setOpen(false);
        scrollToTop();
        return;
      }

      setOpen(false);
    },
    [pathname],
  );

  const isActive = (href: string) => {
    if (href.includes("#")) return isAnchorActive(pathname, hash, href);
    if (href === "/") return pathname === "/" && !hash;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-90 transition-[transform,background-color,color] duration-500",
          hidden && !open && "-translate-y-full",
          scrolled || open
            ? "border-b border-ink/10 bg-paper/92 text-ink backdrop-blur-md"
            : "bg-transparent text-paper",
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="shell flex h-(--nav-h) items-center justify-between gap-4">
          <Link
            href="/"
            onClick={(e) => handleNav(e, "/")}
            aria-label="Mübariz Liseyi — ana səhifə"
            className="group flex shrink-0 items-center gap-3"
          >
            <Monogram className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] tracking-tight">
                MÜBARİZ
              </span>
              <span className="mt-0.5 block text-[0.56rem] tracking-[0.44em] opacity-70">
                LİSEYİ
              </span>
            </span>
          </Link>

          <nav aria-label="Əsas naviqasiya" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn("nav-link", isActive(item.href) && "is-active")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={examCta.href}
              onClick={(e) => handleNav(e, examCta.href)}
              className="btn btn--gold btn--sm hidden md:inline-flex"
            >
              {examCta.label}
              <ArrowUpRight size={14} className="btn__icon" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menyunu bağla" : "Menyunu aç"}
              className="grid h-11 w-11 place-items-center rounded-full border border-current/30 xl:hidden"
            >
              {open ? (
                <X size={19} aria-hidden="true" />
              ) : (
                <Menu size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Səhifə irəliləmə zolağı */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold-2"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0.5 }}
        />
      </header>

      {/* Mobil menyu */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menyu"
          className="noise fixed inset-0 z-110 overflow-y-auto bg-ink text-paper"
        >
          <div className="shell flex min-h-full flex-col">
            <div className="flex h-(--nav-h) items-center justify-between">
              <span className="flex items-center gap-3">
                <Monogram className="h-9 w-9" />
                <span className="leading-none">
                  <span className="block font-display text-[1.05rem]">MÜBARİZ</span>
                  <span className="mt-0.5 block text-[0.56rem] tracking-[0.44em] opacity-70">
                    LİSEYİ
                  </span>
                </span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menyunu bağla"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobil naviqasiya" className="flex flex-1 flex-col justify-center py-8">
              <ul>
                {navItems.map((item, i) => (
                  <li
                    key={item.href}
                    className="menu-item"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNav(e, item.href)}
                      className="group flex items-baseline justify-between gap-4 border-b border-white/10 py-4"
                    >
                      <span
                        className={cn(
                          "font-display text-[1.7rem] leading-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl",
                          isActive(item.href) && "text-gold-3",
                        )}
                      >
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="text-[0.65rem] tracking-[0.2em] opacity-40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="pb-10">
              <Link
                href={examCta.href}
                onClick={(e) => handleNav(e, examCta.href)}
                className="btn btn--gold w-full"
              >
                {examCta.label}
                <ArrowUpRight size={15} className="btn__icon" aria-hidden="true" />
              </Link>
              <p className="mt-6 text-center text-xs tracking-widest text-mist">
                {site.phoneMobile.display}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
