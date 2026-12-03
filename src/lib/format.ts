const AZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avqust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
];

/**
 * "2026-12-19" və ya ISO zaman damğasını "19 dekabr 2026" kimi formatlayır.
 * Tarix hissəsi string-dən oxunur — saat qurşağı sürüşməsinin qarşısını alır.
 */
export function formatDateAz(value: string | null | undefined): string | null {
  if (!value) return null;
  const datePart = value.slice(0, 10);
  const [y, m, d] = datePart.split("-").map(Number);
  if (!y || !m || !d) return null;
  return `${d} ${AZ_MONTHS[m - 1]} ${y}`;
}

/** "19.12.2026" */
export function formatDateShort(value: string | null | undefined): string | null {
  if (!value) return null;
  const datePart = value.slice(0, 10);
  const [y, m, d] = datePart.split("-");
  if (!y || !m || !d) return null;
  return `${d}.${m}.${y}`;
}

/** Kartlarda göstərilən qısa ay adı (böyük hərflə: DEKABR) */
export function splitDateParts(value: string | null | undefined): {
  day: string;
  month: string;
  year: string;
} | null {
  if (!value) return null;
  const datePart = value.slice(0, 10);
  const [y, m, d] = datePart.split("-");
  if (!y || !m || !d) return null;
  const idx = Number(m) - 1;
  return {
    day: d,
    month: (AZ_MONTHS[idx] ?? "").toLocaleUpperCase("az"),
    year: y,
  };
}
