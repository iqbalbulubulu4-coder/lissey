import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** Əlaqə dəvəti zolağı — kağız və footer arasında. */
export function ContactCta() {
  return (
    <section className="noise relative overflow-hidden bg-teal text-paper">
      <div className="shell relative z-10 flex flex-wrap items-end justify-between gap-10 py-16 md:py-24">
        <Reveal>
          <span className="eyebrow text-gold-3">Əlaqə</span>
          <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3.2rem)]">
            Bizimlə əlaqə saxlayın
          </h2>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-paper/85">
            <a href={site.phoneLandline.href} className="underline decoration-white/30 underline-offset-4 transition hover:text-gold-3">
              {site.phoneLandline.display}
            </a>
            <a href={site.phoneMobile.href} className="underline decoration-white/30 underline-offset-4 transition hover:text-gold-3">
              {site.phoneMobile.display}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-wrap gap-4">
          <a href={site.phoneMobile.href} className="btn btn--gold">
            <Phone size={15} aria-hidden="true" />
            Zəng et
          </a>
          <Link href="/elaqe" className="btn btn--ghost">
            Əlaqə səhifəsi
            <ArrowRight size={15} className="btn__icon" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
