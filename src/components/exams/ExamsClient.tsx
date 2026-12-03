"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ExamRow } from "@/lib/types";
import { getSupabase } from "@/lib/supabase/client";
import { formatDateAz, splitDateParts } from "@/lib/format";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { RegistrationModal } from "@/components/exams/RegistrationModal";
import { cn } from "@/lib/cn";

type Status = "loading" | "ready" | "error";

function ExamDateBlock({ date }: { date: string | null }) {
  const parts = splitDateParts(date);
  if (!parts) {
    return (
      <div className="text-sm leading-relaxed text-slate">
        Tarix
        <br />
        tezliklə
      </div>
    );
  }
  return (
    <div className="flex items-baseline gap-3" aria-label={formatDateAz(date) ?? undefined}>
      <span className="display text-4xl sm:text-5xl">{parts.day}</span>
      <span className="leading-tight">
        <span className="block text-[0.68rem] font-semibold tracking-[0.2em] text-gold uppercase">
          {parts.month}
        </span>
        <span className="block text-xs tracking-widest text-slate">{parts.year}</span>
      </span>
    </div>
  );
}

/** Kateqoriya 2 — aylıq sınaq imtahanları (Supabase-dən dinamik). */
export function ExamsClient() {
  const [exams, setExams] = useState<ExamRow[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [activeExam, setActiveExam] = useState<ExamRow | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from("exams")
          .select("*")
          .eq("category", "ayliq")
          .order("exam_date", { ascending: true, nullsFirst: false });
        if (error) throw error;
        if (cancelled) return;
        setExams((data ?? []) as ExamRow[]);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const openExams = exams.filter((e) => e.registration_open);

  if (status === "loading") {
    return (
      <div role="status" aria-label="İmtahanlar yüklənir" className="border-t border-ink/14">
        {[0, 1].map((i) => (
          <div key={i} className="grid gap-6 py-9 md:grid-cols-[10rem_1fr_12rem]">
            <Skeleton className="h-14 w-32" />
            <div className="space-y-3">
              <Skeleton className="h-7 w-64" />
              <Skeleton className="h-4 w-full max-w-xl" />
            </div>
            <Skeleton className="h-12 w-40 justify-self-start" />
          </div>
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <EmptyState
        title="İmtahanları yükləmək mümkün olmadı"
        text="Zəhmət olmasa bir az sonra yenidən cəhd edin."
      />
    );
  }

  if (exams.length === 0) {
    return (
      <EmptyState
        title="Hazırda aylıq sınaq imtahanı yoxdur"
        text="Yeni imtahanlar elan olunanda burada görünəcək."
      />
    );
  }

  return (
    <>
      <ul className="border-t border-ink/14">
        {exams.map((exam) => (
          <li
            key={exam.id}
            className="exam-row grid gap-5 border-b border-ink/14 px-2 py-8 md:grid-cols-[10rem_1fr_auto] md:items-center md:gap-8 md:px-3"
          >
            <ExamDateBlock date={exam.exam_date} />

            <div className="min-w-0">
              <h3 className="display text-[clamp(1.3rem,2.2vw,1.75rem)]">{exam.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {exam.target_grades && (
                  <span className="rounded-full border border-ink/15 px-3 py-1 text-[0.66rem] font-semibold tracking-[0.14em] text-slate uppercase">
                    Siniflər: {exam.target_grades}
                  </span>
                )}
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[0.66rem] font-semibold tracking-[0.14em] uppercase",
                    exam.registration_open
                      ? "bg-teal/12 text-teal"
                      : "bg-danger/10 text-danger",
                  )}
                >
                  {exam.registration_open ? "Qeydiyyat açıqdır" : "Qeydiyyat bağlıdır"}
                </span>
              </div>
              {exam.description && (
                <p className="mt-4 max-w-2xl text-[0.97rem] leading-relaxed text-slate">
                  {exam.description}
                </p>
              )}
            </div>

            <div>
              {exam.registration_open ? (
                <button
                  type="button"
                  onClick={() => setActiveExam(exam)}
                  className="btn btn--solid"
                >
                  Qeydiyyat
                  <ArrowRight size={15} className="btn__icon" aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn btn--solid" disabled>
                  Qeydiyyat bağlıdır
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      {activeExam && (
        <RegistrationModal
          exam={activeExam}
          openExams={openExams.length > 0 ? openExams : [activeExam]}
          onClose={() => setActiveExam(null)}
        />
      )}
    </>
  );
}
