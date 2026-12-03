"use client";

import Link from "next/link";
import { ArrowUp, MessageCircle, Music2, MapPin, Phone } from "lucide-react";
import { navItems, site } from "@/lib/content";
import { scrollToTop } from "@/lib/lenis-instance";
import { Monogram } from "@/components/ui/Monogram";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { CopyrightYear } from "@/components/ui/CopyrightYear";

const socials = [
  { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.tiktok, label: "TikTok", Icon: Music2 },
  { href: `https://wa.me/${site.whatsappNumber}`, label: "WhatsApp", Icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-ink text-paper">
      <div className="shell relative z-10 pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram className="h-11 w-11" />
              <span className="leading-none">
                <span className="block font-display text-xl">MÜBARİZ</span>
                <span className="mt-1 block text-[0.6rem] tracking-[0.44em] opacity-70">
                  LİSEYİ
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              {site.name} 2010-cu ildən etibarən fəaliyyət göstərir — məzunlarının
              universitetlərə qəbulunda uğurlu nəticələr əldə edib.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition-all duration-400 hover:-translate-y-1 hover:border-gold-2 hover:bg-gold-2 hover:text-ink"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Alt naviqasiya" className="md:col-span-3">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.24em] text-gold-3 uppercase">
              Naviqasiya
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist transition-colors duration-300 hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.24em] text-gold-3 uppercase">
              Əlaqə
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={site.phoneLandline.href}
                  className="group flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <Phone size={15} aria-hidden="true" className="text-gold-2" />
                  <span className="tracking-wide">{site.phoneLandline.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.phoneMobile.href}
                  className="group flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <Phone size={15} aria-hidden="true" className="text-gold-2" />
                  <span className="tracking-wide">{site.phoneMobile.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <MapPin size={15} aria-hidden="true" className="text-gold-2" />
                  <span className="underline decoration-white/25 underline-offset-4">
                    Google Maps-də aç
                  </span>
                </a>
              </li>
            </ul>
            <Link href="/imtahanlar#qebul" className="btn btn--gold btn--sm mt-7">
              İmtahana qeydiyyat
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="footer-wordmark mt-14 -mb-2 whitespace-nowrap"
        >
          MÜBARİZ LİSEYİ
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. Bütün hüquqlar qorunur.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper"
            >
              Instagram
            </a>
            <a
              href={site.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper"
            >
              TikTok
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="back-to-top"
              aria-label="Səhifənin yuxarısına qayıt"
              title="Yuxarı"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
