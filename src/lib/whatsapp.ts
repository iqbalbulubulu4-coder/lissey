import { site } from "@/lib/content";

export const WHATSAPP_NUMBER = site.whatsappNumber;

export type RegistrationInput = {
  studentName: string;
  parentPhone: string;
  grade: string;
  examTitle: string;
  examDate: string | null;
};

/**
 * Valideynin doldurduğu məlumatlardan WhatsApp üçün Azərbaycan dilində
 * mesaj qurur. Heç bir məlumat bazaya yazılmır — valideyn mesajı
 * WhatsApp-da özü göndərir.
 */
export function buildRegistrationMessage(input: RegistrationInput): string {
  const examLine = input.examDate
    ? `${input.examTitle} (${input.examDate})`
    : input.examTitle;

  return [
    "Salam! Mübariz Liseyinin aylıq sınaq imtahanına qeydiyyat.",
    "",
    `Şagirdin adı və soyadı: ${input.studentName}`,
    `Valideynin əlaqə nömrəsi: ${input.parentPhone}`,
    `Şagirdin sinfi: ${input.grade}`,
    `İmtahan: ${examLine}`,
  ].join("\n");
}

/** wa.me bağlantısı — mesaj URL-ə kodlanır, göndərməni valideyn təsdiqləyir. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
