import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Əlaqə",
  description:
    "Mübariz Liseyi ilə əlaqə: telefon nömrələri, WhatsApp, Instagram, TikTok və xəritə.",
  alternates: { canonical: "/elaqe" },
  openGraph: {
    title: "Əlaqə — Mübariz Liseyi",
    description: "Mübariz Liseyi ilə əlaqə məlumatları.",
    url: "/elaqe",
  },
};

const socialLinks = [
  { href: site.instagram, label: "Instagram", handle: "@mubariz.liseyi", Icon: InstagramIcon },
  { href: site.tiktok, label: "TikTok", handle: "@mubariz.liseyi", Icon: Music2 },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Əlaqə"
        title="Bizimlə əlaqə saxlayın"
        description="Suallarınız üçün telefon nömrələrimiz, WhatsApp və sosial şəbəkələrimiz hazırdır."
        crumbs={[{ label: "Ana səhifə", href: "/" }, { label: "Əlaqə" }]}
      />

      <section className="section">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Telefonlar */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow text-gold">Telefon</span>
              <div className="mt-8 border-t border-ink/14">
                <a
                  href={site.phoneLandline.href}
                  className="group flex flex-wrap items-center justify-between gap-5 border-b border-ink/14 py-8"
                >
                  <span className="display text-[clamp(1.5rem,3.4vw,2.6rem)] transition-colors duration-300 group-hover:text-gold">
                    {site.phoneLandline.display}
                  </span>
                  <span className="btn btn--solid btn--sm">
                    <Phone size={14} aria-hidden="true" />
                    Zəng et
                  </span>
                </a>
                <a
                  href={site.phoneMobile.href}
                  className="group flex flex-wrap items-center justify-between gap-5 border-b border-ink/14 py-8"
                >
                  <span className="display text-[clamp(1.5rem,3.4vw,2.6rem)] transition-colors duration-300 group-hover:text-gold">
                    {site.phoneMobile.display}
                  </span>
                  <span className="btn btn--solid btn--sm">
                    <Phone size={14} aria-hidden="true" />
                    Zəng et
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--solid"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp-da yaz
              </a>
              <a href={site.phoneLandline.href} className="btn btn--ghost">
                Ofisə zəng et
                <ArrowUpRight size={15} className="btn__icon" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* Xəritə + sosial şəbəkələr */}
          <div className="space-y-7 lg:col-span-5">
            <Reveal delay={0.05}>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="group noise relative block overflow-hidden rounded-lg bg-ink p-8 text-paper transition-transform duration-500 hover:-translate-y-1"
              >
                <span className="relative z-10 flex flex-col">
                  <span className="eyebrow text-gold-3">
                    <MapPin size={13} aria-hidden="true" />
                    Yerləşmə
                  </span>
                  <span className="display mt-5 text-2xl sm:text-3xl">
                    Xəritədə açın
                  </span>
                  <span className="mt-3 text-sm text-mist">
                    Mübariz Liseyi — Google Maps
                  </span>
                  <span className="btn btn--gold btn--sm mt-7 self-start">
                    Google Maps-də aç
                    <ArrowUpRight size={14} className="btn__icon" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.12} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks.map(({ href, label, handle, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-ink/14 bg-paper-2/50 px-6 py-5 transition-all duration-400 hover:-translate-y-1 hover:border-gold hover:bg-paper-2"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-gold-2 group-hover:text-ink">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="block text-xs text-slate">{handle}</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-slate transition-transform duration-400 group-hover:translate-x-1 group-hover:text-gold"
                  />
                </a>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
