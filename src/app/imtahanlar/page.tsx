import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdmissionBlock } from "@/components/exams/AdmissionBlock";
import { ExamsClient } from "@/components/exams/ExamsClient";

export const metadata: Metadata = {
  title: "İmtahanlar",
  description:
    "Mübariz Liseyi liseyə qəbul imtahanı və aylıq sınaq imtahanları — qeydiyyat və təlimatlar.",
  alternates: { canonical: "/imtahanlar" },
  openGraph: {
    title: "İmtahanlar — Mübariz Liseyi",
    description:
      "Liseyə qəbul imtahanı və aylıq sınaq imtahanları üzrə qeydiyyat.",
    url: "/imtahanlar",
  },
};

export default function ExamsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Qeydiyyat"
        title="İmtahanlar"
        description="Liseyə qəbul imtahanı və aylıq sınaq imtahanları burada elan olunur."
        crumbs={[{ label: "Ana səhifə", href: "/" }, { label: "İmtahanlar" }]}
      />

      <AdmissionBlock />

      <section id="ayliq" className="section border-t border-ink/10 bg-paper-2/45">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Aylıq imtahanlar"
            title="Aylıq sınaq imtahanları"
            intro="Qeydiyyat valideyn tərəfindən tamamlanır: forma doldurulur, sonra WhatsApp-da hazır mesaj göndərilir."
          />
          <ExamsClient />
        </div>
      </section>
    </>
  );
}
