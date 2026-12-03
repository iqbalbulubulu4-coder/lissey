import { ExternalLink } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Kateqoriya 1 — LİSEYƏ QƏBUL İMTAHANI.
 * Poster və Google Form bağlantısı spesifikasiyaya uyğun, statikdir.
 */
export function AdmissionBlock() {
  return (
    <section id="qebul" className="section">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-paper-2 shadow-[0_40px_90px_-50px_rgba(11,17,23,0.55)] ring-1 ring-ink/10">
            <SmartImage
              src={site.admissionPoster}
              alt="Liseyə qəbul imtahanı — qeydiyyat afişi"
              fill
              sizes="(max-width: 1024px) 92vw, 44vw"
              priority
              className="absolute inset-0"
              imgClassName="absolute inset-0 object-contain"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow text-gold">01 — Qeydiyyat</span>
          <h2 className="display h2 mt-5">LİSEYƏ QƏBUL İMTAHANI</h2>
          <p className="lede mt-6 max-w-lg">
            Qeydiyyat rəsmi forma vasitəsilə aparılır — aşağıdakı düymə ilə formu
            doldurun.
          </p>
          <a
            href={site.googleForm}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--solid mt-9"
          >
            Qeydiyyatdan keç
            <ExternalLink size={15} className="btn__icon" aria-hidden="true" />
          </a>
          <p className="mt-4 text-xs tracking-wide text-slate">
            Form yeni brauzer tabında açılır.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
