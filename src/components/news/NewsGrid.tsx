"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import type { NewsRow } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";
import { SkeletonNewsCard } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { NewsCard } from "@/components/news/NewsCard";

type Status = "loading" | "ready" | "error";

/** Xəbərlər səhifəsi şəbəkəsi — bütün dərc olunmuş xəbərlər. */
export function NewsGrid() {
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
          .order("published_at", { ascending: false });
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

  if (status === "loading") {
    return (
      <div role="status" aria-label="Xəbərlər yüklənir" className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <SkeletonNewsCard key={i} />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <EmptyState
        title="Xəbərləri yükləmək mümkün olmadı"
        text="Zəhmət olmasa bir az sonra yenidən cəhd edin."
      />
    );
  }

  if (news.length === 0) {
    return (
      <EmptyState
        title="Hələlik xəbər yoxdur"
        text="Yeni xəbərlər və elanlar burada paylanacaq."
      />
    );
  }

  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {news.map((item, i) => (
        <Reveal key={item.id} delay={(i % 3) * 0.08} className="h-full">
          <NewsCard news={item} />
        </Reveal>
      ))}
    </div>
  );
}
