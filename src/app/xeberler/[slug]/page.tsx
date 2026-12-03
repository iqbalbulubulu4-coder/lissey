import type { Metadata } from "next";
import { NewsArticle } from "@/components/news/NewsArticle";

type Props = { params: Promise<{ slug: string }> };

// Dinamik xəbər detayı: shell-də `usePathname` olduğu üçün bu marşrut
// prerender edilmir, naviqasiya zamanı bloklayıcı render olur.
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // Mətn brauzer tərəfindən Supabase-dən yüklənir (RLS: yalnız dərc olunmuş
  // xəbərlər). Başlıq şablonu + kanonik ünvan SEO üçün burada təyin olunur.
  return {
    title: "Xəbər",
    description:
      "Mübariz Liseyi xəbər və elanları — rəsmi məktəb duyuruları.",
    alternates: { canonical: `/xeberler/${slug}` },
    openGraph: {
      title: "Xəbər — Mübariz Liseyi",
      description: "Mübariz Liseyi xəbər və elanları.",
      url: `/xeberler/${slug}`,
      type: "article",
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  return <NewsArticle slug={slug} />;
}
