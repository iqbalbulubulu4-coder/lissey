"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import type { ExamRow, NewsRow } from "@/lib/types";
import { getSupabase, resolveImageUrl } from "@/lib/supabase/client";
import { formatDateAz } from "@/lib/format";
import { SmartImage } from "@/components/ui/SmartImage";
import { RichText } from "@/components/ui/RichText";
import { Skeleton } from "@/components/ui/Skeleton";
import { Reveal } from "@/components/ui/Reveal";

type Status = "loading" | "ready" | "notfound" | "error";

/** Xəbər detay səhifəsi (dinamik mətn + bağlı imtahan bloku). */
export function NewsArticle({ slug }: { slug: string }) {
  const [status, setStatus] = useState<Status>("loading");
  const [news, setNews] = useState<NewsRow | null>(null);
  const [linkedExam, setLinkedExam] = useState<ExamRow | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .eq("slug", slug)
          .eq("is_published", true)
          .maybeSingle();
        if (error) throw error;
        if (cancelled) return;

        if (!data) {
          setStatus("notfound");
          return;
        }

        const row = data as NewsRow;
        setNews(row);

        if (row.linked_exam_id) {
          const { data: exam } = await supabase
            .from("exams")
            .select("*")
            .eq("id", row.linked_exam_id)
            .maybeSingle();
          if (!cancelled && exam) setLinkedExam(exam as ExamRow);
        }

        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (status === "loading") {
    return (
      <div className="page-header noise">
        <div className="shell relative z-10">
          <Skeleton dark className="h-4 w-40" />
          <Skeleton dark className="mt-8 h-12 w-3/4 max-w-2xl" />
          <Skeleton dark className="mt-4 h-12 w-1/2 max-w-xl" />
        </div>
        <div className="shell py-16">
          <Skeleton dark className="aspect-16/9 w-full" />
          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-5 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (status === "notfound" || (status === "ready" && !news)) {
    return (
      <div className="page-header noise min-h-[60vh]">
        <div className="shell relative z-10 flex min-h-[40vh] flex-col items-start justify-center">
          <span className="eyebrow text-gold-3">404</span>
          <h1 className="display mt-5 text-4xl sm:text-5xl">Xəbər tapılmadı</h1>
          <p className="mt-5 max-w-md text-mist">
            Bu xəbər silinmiş və ya dərc olunmamış ola bilər.
          </p>
          <Link href="/xeberler" className="btn btn--gold mt-9">
            <ArrowLeft size={15} className="btn__icon" aria-hidden="true" />
            Bütün xəbərlər
          </Link>
        </div>
      </div>
    );
  }

  if (status === "error" || !news) {
    return (
      <div className="page-header noise min-h-[60vh]">
        <div className="shell relative z-10 flex min-h-[40vh] flex-col items-start justify-center">
          <span className="eyebrow text-gold-3">Xəta</span>
          <h1 className="display mt-5 text-4xl sm:text-5xl">
            Xəbəri yükləmək mümkün olmadı
          </h1>
          <Link href="/xeberler" className="btn btn--gold mt-9">
            <ArrowLeft size={15} className="btn__icon" aria-hidden="true" />
            Bütün xəbərlər
          </Link>
        </div>
      </div>
    );
  }

  const cover = resolveImageUrl(news.cover_image, "news");
  const date = formatDateAz(news.published_at);

  return (
    <article>
      <header className="page-header noise">
        <div className="shell relative z-10">
          <nav
            aria-label="Sayt yolu"
            className="mb-7 flex flex-wrap items-center gap-2 text-[0.68rem] font-medium tracking-[0.2em] text-mist uppercase"
          >
            <Link href="/" className="transition-colors hover:text-gold-3">
              Ana səhifə
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/xeberler" className="transition-colors hover:text-gold-3">
              Xəbərlər
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-paper/85">Xəbər</span>
          </nav>
          {date && (
            <span className="eyebrow text-gold-3">
              <time dateTime={news.published_at.slice(0, 10)}>{date}</time>
            </span>
          )}
          <h1 className="display mt-5 max-w-4xl text-3xl sm:text-4xl md:text-5xl">
            {news.title}
          </h1>
        </div>
      </header>

      {cover && (
        <div className="shell relative z-10 -mt-10 sm:-mt-14">
          <div className="relative aspect-16/9 max-h-[520px] overflow-hidden rounded-lg bg-ink-700 shadow-[0_50px_110px_-60px_rgba(11,17,23,0.7)] ring-1 ring-ink/10">
            <SmartImage
              src={cover}
              alt={news.title}
              fill
              sizes="(max-width: 1360px) 92vw, 1200px"
              priority
              className="absolute inset-0"
              imgClassName="absolute inset-0"
            />
          </div>
        </div>
      )}

      <div className="shell py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          {news.excerpt && (
            <p className="display mb-9 border-l-2 border-gold pl-5 text-[clamp(1.15rem,2vw,1.45rem)] leading-snug text-ink">
              {news.excerpt}
            </p>
          )}

          <RichText content={news.content} />

          {linkedExam && (
            <Reveal className="mt-12 rounded-lg border border-ink/14 bg-paper-2/70 p-7">
              <span className="eyebrow text-gold">
                <CalendarDays size={13} aria-hidden="true" />
                İmtahan elanı
              </span>
              <h2 className="display mt-4 text-2xl">{linkedExam.title}</h2>
              <p className="mt-2 text-sm text-slate">
                {formatDateAz(linkedExam.exam_date) ?? "Tarix tezliklə"}
                {linkedExam.target_grades
                  ? ` · Siniflər: ${linkedExam.target_grades}`
                  : ""}
              </p>
              <Link href="/imtahanlar#ayliq" className="btn btn--solid mt-6">
                İmtahana bax
                <ArrowRight size={15} className="btn__icon" aria-hidden="true" />
              </Link>
            </Reveal>
          )}

          <div className="mt-14 border-t border-ink/14 pt-8">
            <Link href="/xeberler" className="arrow-link">
              <ArrowLeft size={14} aria-hidden="true" />
              Bütün xəbərlər
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
