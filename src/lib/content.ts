/**
 * Saytın statik məzmunu (static configuration).
 * Dinamik xəbər/imtahan/nəticə məlumatları Supabase-dən oxunur —
 * bu faylda yalnız spesifikasiya ilə verilmiş dəqiq mətnlər, linklər
 * və videolar saxlanılır.
 */

export const R2_BASE = "https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev";

export const site = {
  name: "Mübariz Liseyi",
  nameUpper: "MÜBARİZ LİSEYİ",
  shortName: "MÜBARİZ",
  founded: 2010,
  headline: "Gələcəyin uğurlu insanları burada yetişir.",
  aboutIntro:
    "Mübariz Liseyi 2010-cu ildən etibarən fəaliyyət göstərir. Fəaliyyətə başladığı gündən bu günədək məzunlarının universitetlərə qəbulunda uğurlu nəticələr əldə edib.",
  description:
    "Mübariz Liseyi 2010-cu ildən etibarən fəaliyyət göstərir. Cambridge Beynəlxalq Məktəbi statusuna malik lisey — qəbul imtahanları, aylıq sınaq imtahanları, olimpiada nəticələri və xəbərlər.",
  phoneLandline: { display: "(994 25) 295 24 03/13", href: "tel:+994252952403" },
  phoneMobile: { display: "+994 77 220 20 21", href: "tel:+994772202021" },
  whatsappNumber: "994772202021",
  instagram: "https://www.instagram.com/mubariz.liseyi/",
  tiktok: "https://www.tiktok.com/@mubariz.liseyi",
  maps: "https://maps.app.goo.gl/vjuqhpcXx2sP37H36",
  googleForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSeP2qif7NgmkMtZhbu0Iem1ZiVMPbtMGAoRcPLwNmr1Ma7OCA/viewform",
  admissionPoster: `${R2_BASE}/popo.jpg`,
} as const;

export const videos = {
  hero: `${R2_BASE}/11.mp4`,
  lessons: `${R2_BASE}/12.mp4`,
  events: `${R2_BASE}/13.mp4`,
} as const;

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/", label: "Ana səhifə" },
  { href: "/#haqqimizda", label: "Haqqımızda" },
  { href: "/#derlerimiz", label: "Dərslərimiz" },
  { href: "/#neticelerimiz", label: "Nəticələrimiz" },
  { href: "/imtahanlar", label: "İmtahanlar" },
  { href: "/xeberler", label: "Xəbərlər və elanlar" },
  { href: "/elaqe", label: "Əlaqə" },
];

/** "İmtahana qeydiyyat" CTA — imtahanlar səhifəsinin qəbul bölməsinə. */
export const examCta = { href: "/imtahanlar#qebul", label: "İmtahana qeydiyyat" };

export const aboutBlocks = [
  {
    index: "01",
    title: "CAMBRIDGE BEYNƏLXALQ MƏKTƏBİ",
    text: "Kompleks Böyük Britaniyanın Kembric Universitetinin təhsil proqramı üzrə beynəlxalq akkreditasiyadan keçərək 'Cambridge Beynəlxalq Məktəbi' statusunu qazanıb.",
  },
  {
    index: "02",
    title: "OLİMPİADA VƏ MÜSABİQƏ UĞURLARI",
    text: "Şagirdlər Regeneron ISEF, TIMO və GHMMC kimi beynəlxalq elm və riyaziyyat olimpiadalarında medallar və xüsusi mükafatlar qazanıblar.",
  },
  {
    index: "03",
    title: "DƏRNƏKLƏR VƏ PROQRAMLAR",
    text: "Tədrislə yanaşı xarici dillər, Şahmat, Debat, İntellektual oyunlar, Məktəb jurnalistikası və Xor kimi dərnəklər fəaliyyət göstərir.",
  },
] as const;

/** Nəticə bölmələri — Supabase `results.category` dəyərləri ilə uyğundur. */
export const resultCategories = [
  { key: "qebul", title: "Qəbul imtahanı nəticələrimiz" },
  { key: "olimpiada", title: "Olimpiada nəticələrimiz" },
  { key: "sabahin_alimleri", title: "Sabahın alimləri müsabiqəsinin nəticələri" },
] as const;

/** Ana səhifədəki nazik lent — yalnız təsdiqlənmiş faktlardan ibarətdir. */
export const marqueeItems = [
  "2010-cu ildən fəaliyyətdə",
  "Cambridge Beynəlxalq Məktəbi",
  "Regeneron ISEF",
  "TIMO",
  "GHMMC",
  "Şahmat",
  "Debat",
  "İntellektual oyunlar",
  "Məktəb jurnalistikası",
  "Xor",
] as const;
