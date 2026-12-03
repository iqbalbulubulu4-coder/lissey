import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsRow } from "@/lib/types";
import { formatDateAz } from "@/lib/format";
import { resolveImageUrl } from "@/lib/supabase/client";
import { SmartImage } from "@/components/ui/SmartImage";

/** Xəbər kartı — ana səhifə önizləməsi və xəbərlər səhifəsi üçün. */
export function NewsCard({ news, featured = false }: { news: NewsRow; featured?: boolean }) {
  const cover = resolveImageUrl(news.cover_image, "news");
  const date = formatDateAz(news.published_at);

  return (
    <Link href={`/xeberler/${news.slug}`} className="news-card group h-full">
      <div
        className={`news-card__media relative overflow-hidden ${
          featured ? "aspect-16/9 sm:aspect-21/9" : "aspect-16/10"
        }`}
      >
        {cover ? (
          <SmartImage
            src={cover}
            alt={news.title}
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
            className="absolute inset-0"
            imgClassName="absolute inset-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="news-card__fallback absolute inset-0 flex items-end p-6"
          >
            <span className="display text-[clamp(2rem,6vw,4rem)] leading-none text-paper/20">
              MÜBARİZ
            </span>
          </div>
        )}
        {news.linked_exam_id && (
          <span className="absolute top-4 left-4 rounded-full bg-gold-2 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-ink uppercase">
            İmtahan elanı
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {date && (
          <time
            dateTime={news.published_at.slice(0, 10)}
            className="text-[0.68rem] font-semibold tracking-[0.2em] text-gold uppercase"
          >
            {date}
          </time>
        )}
        <h3
          className={`display mt-3 leading-snug ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}
        >
          {news.title}
        </h3>
        {news.excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">
            {news.excerpt}
          </p>
        )}
        <span className="arrow-link mt-auto pt-6 self-start">
          Oxu
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
