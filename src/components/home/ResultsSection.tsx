"use client";

import { useEffect, useState } from "react";
import { resultCategories } from "@/lib/content";
import { getSupabase } from "@/lib/supabase/client";
import type { ResultRow } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResultsCarousel, type CarouselStatus } from "@/components/results/ResultsCarousel";

const CATEGORY_KEYS = resultCategories.map((c) => c.key as string);

/** Üç müstəqil nəticə karuseli — hamısı Supabase `results` cədvəlindən. */
export function ResultsSection() {
  const [groups, setGroups] = useState<Record<string, ResultRow[]>>({});
  const [status, setStatus] = useState<CarouselStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from("results")
          .select("*")
          .in("category", CATEGORY_KEYS)
          .order("display_order", { ascending: true });

        if (error) throw error;
        if (cancelled) return;

        const grouped: Record<string, ResultRow[]> = {};
        for (const key of CATEGORY_KEYS) grouped[key] = [];
        for (const row of (data ?? []) as ResultRow[]) {
          if (!grouped[row.category]) grouped[row.category] = [];
          grouped[row.category].push(row);
        }
        setGroups(grouped);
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
    <section
      id="neticelerimiz"
      className="noise section relative overflow-hidden bg-ink text-paper"
    >
      <div className="shell relative z-10">
        <SectionHeading dark index="04" title="Nəticələrimiz" />

        <div className="mt-2 space-y-16 md:space-y-20">
          {resultCategories.map((category) => (
            <ResultsCarousel
              key={category.key}
              title={category.title}
              items={groups[category.key] ?? []}
              status={status}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
