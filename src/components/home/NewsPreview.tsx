"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSupabase } from "@/lib/supabase/client";
import type { NewsRow } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SkeletonNewsCard } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { NewsCard } from "@/components/news/NewsCard";

type Status = "loading" | "ready" | "error";

/** Ana səhifədə son üç xəbərin önizləməsi. */
export function NewsPreview() {
  const [news, setNews] = useState<NewsRow[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .eq("is_published", true)
          .order("published_at", { ascending: false })
          .limit(3);
        if (error) throw error;
        if (cancelled) return;
        setNews((data ?? []) as NewsRow[]);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="xeberler" className="section border-t border-ink/10">
      <div className="shell">
        <SectionHeading
          index="05"
          title="Xəbərlər və elanlar"
          action={
            <Link href="/xeberler" className="arrow-link">
              Hamısına bax
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        {status === "loading" && (
          <div role="status" aria-label="Xəbərlər yüklənir" className="grid gap-7 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <SkeletonNewsCard key={i} />
            ))}
          </div>
        )}

        {status === "error" && (
          <EmptyState
            title="Xəbərləri yükləmək mümkün olmadı"
            text="Zəhmət olmasa bir az sonra yenidən cəhd edin."
          />
        )}

        {status === "ready" && news.length === 0 && (
          <EmptyState
            title="Hələlik xəbər yoxdur"
            text="Yeni xəbərlər və elanlar burada paylanacaq."
          />
        )}

        {status === "ready" && news.length > 0 && (
          <div className="grid gap-7 md:grid-cols-3">
            {news.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.09} className="h-full">
                <NewsCard news={item} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
