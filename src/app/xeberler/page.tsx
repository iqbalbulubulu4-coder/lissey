import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsGrid } from "@/components/news/NewsGrid";

export const metadata: Metadata = {
  title: "Xəbərlər və elanlar",
  description:
    "Mübariz Liseyi xəbərləri, elanları və imtahan duyuruları — ən son yeniliklər.",
  alternates: { canonical: "/xeberler" },
  openGraph: {
    title: "Xəbərlər və elanlar — Mübariz Liseyi",
    description: "Mübariz Liseyi xəbərləri, elanları və imtahan duyuruları.",
    url: "/xeberler",
  },
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yeniliklər"
        title="Xəbərlər və elanlar"
        description="Məktəb xəbərləri, rəsmi elanlar və imtahan duyuruları."
        crumbs={[{ label: "Ana səhifə", href: "/" }, { label: "Xəbərlər və elanlar" }]}
      />
      <section className="section">
        <div className="shell">
          <NewsGrid />
        </div>
      </section>
    </>
  );
}
