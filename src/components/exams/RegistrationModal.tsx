"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import type { ExamRow } from "@/lib/types";
import { formatDateAz } from "@/lib/format";
import { buildRegistrationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { startScroll, stopScroll } from "@/lib/lenis-instance";
import { cn } from "@/lib/cn";

type Props = {
  exam: ExamRow;
  openExams: ExamRow[];
  onClose: () => void;
};

type FormState = {
  studentName: string;
  parentPhone: string;
  grade: string;
  examId: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const GRADES = Array.from({ length: 11 }, (_, i) => String(i + 1));

function validate(form: FormState): Errors {
  const errors: Errors = {};

  if (form.studentName.trim().length < 3) {
    errors.studentName = "Şagirdin adını və soyadını daxil edin.";
  }

  const normalized = form.parentPhone.replace(/[\s()-]/g, "");
  if (!/^(\+?994|0)\d{7,12}$/.test(normalized)) {
    errors.parentPhone =
      "Düzgün nömrə daxil edin (məs: +994 50 123 45 67 və ya 050 123 45 67).";
  }

  if (!form.grade) {
    errors.grade = "Şagirdin sinfini seçin.";
  }

  if (!form.examId) {
    errors.examId = "İmtahanı seçin.";
  }

  return errors;
}

/**
 * Aylıq sınaq imtahanı qeydiyyatı — məlumatlar bazaya yazılmır;
 * validate olunduqdan sonra WhatsApp-da göndərmək üçün açılır.
 */
export function RegistrationModal({ exam, openExams, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState<FormState>({
    studentName: "",
    parentPhone: "",
    grade: "",
    examId: exam.id,
  });

  useEffect(() => {
    stopScroll();
    (firstInputRef.current ?? closeRef.current)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [onClose]);

  const selectedExam =
    openExams.find((e) => e.id === form.examId) ?? exam;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = buildRegistrationMessage({
      studentName: form.studentName.trim(),
      parentPhone: form.parentPhone.trim(),
      grade: form.grade,
      examTitle: selectedExam.title,
      examDate: formatDateAz(selectedExam.exam_date),
    });

    // Valideyn WhatsApp-da mesajı özü göndərir — avtomatik göndərmə yoxdur.
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="overlay__panel relative w-full max-w-lg rounded-xl bg-[#fdfcf9] p-7 shadow-2xl sm:p-9">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Qeydiyyat formunu bağla"
          className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:bg-ink hover:text-paper"
        >
          <X size={17} aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal/10 text-teal">
              <CheckCircle2 size={30} aria-hidden="true" />
            </span>
            <h2 id="registration-title" className="display mt-6 text-2xl">
              WhatsApp açıldı
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate">
              Qeydiyyat mesajı hazırdır. Göndərmə əməliyyatını WhatsApp-da
              özünüz təsdiqləməlisiniz — mesaj avtomatik göndərilmir.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn btn--solid"
              >
                Yeni məlumat doldur
              </button>
              <button type="button" onClick={onClose} className="btn btn--ghost">
                Bağla
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="eyebrow text-gold">Qeydiyyat</span>
            <h2 id="registration-title" className="display mt-4 pr-10 text-2xl sm:text-[1.7rem]">
              {exam.title}
            </h2>
            <p className="mt-2 text-sm text-slate">
              {formatDateAz(exam.exam_date) ?? "Tarix yaxın zamanda elan olunacaq"}
              {exam.target_grades ? ` · Siniflər: ${exam.target_grades}` : ""}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="field">
                <label htmlFor="reg-name" className="field__label">
                  Şagirdin adı və soyadı
                </label>
                <input
                  id="reg-name"
                  ref={firstInputRef}
                  type="text"
                  autoComplete="name"
                  value={form.studentName}
                  onChange={(e) => set("studentName", e.target.value)}
                  placeholder="Məs: Aygün Məmmədova"
                  aria-invalid={Boolean(errors.studentName)}
                  className={cn("field__input", errors.studentName && "is-invalid")}
                />
                {errors.studentName && (
                  <p className="field__error" role="alert">
                    {errors.studentName}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="reg-phone" className="field__label">
                  Valideynin əlaqə nömrəsi
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.parentPhone}
                  onChange={(e) => set("parentPhone", e.target.value)}
                  placeholder="+994 50 123 45 67"
                  aria-invalid={Boolean(errors.parentPhone)}
                  className={cn("field__input", errors.parentPhone && "is-invalid")}
                />
                {errors.parentPhone && (
                  <p className="field__error" role="alert">
                    {errors.parentPhone}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="field">
                  <label htmlFor="reg-grade" className="field__label">
                    Şagirdin sinfi
                  </label>
                  <select
                    id="reg-grade"
                    value={form.grade}
                    onChange={(e) => set("grade", e.target.value)}
                    aria-invalid={Boolean(errors.grade)}
                    className={cn("field__select", errors.grade && "is-invalid")}
                  >
                    <option value="">Seçin</option>
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}-ci sinif
                      </option>
                    ))}
                  </select>
                  {errors.grade && (
                    <p className="field__error" role="alert">
                      {errors.grade}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="reg-exam" className="field__label">
                    İmtahanın seçimi
                  </label>
                  <select
                    id="reg-exam"
                    value={form.examId}
                    onChange={(e) => set("examId", e.target.value)}
                    aria-invalid={Boolean(errors.examId)}
                    className={cn("field__select", errors.examId && "is-invalid")}
                  >
                    {openExams.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.title}
                        {e.exam_date ? ` — ${formatDateAz(e.exam_date)}` : ""}
                      </option>
                    ))}
                  </select>
                  {errors.examId && (
                    <p className="field__error" role="alert">
                      {errors.examId}
                    </p>
                  )}
                </div>
              </div>

              <p className="rounded-md border border-ink/10 bg-paper-2/70 px-4 py-3 text-xs leading-relaxed text-slate">
                Məlumatlar saytda saxlanılmır. Doldurduqdan sonra WhatsApp-da
                hazır mesaj açılır və göndərməni siz təsdiqləyirsiniz.
              </p>

              <button type="submit" className="btn btn--gold w-full">
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp-da göndər
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
