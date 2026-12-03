# Mübariz Liseyi — Rəsmi Sayt

Mübariz Liseyi (Azərbaycan, 2010) üçün tam funksional, premium təhsil saytı.
Azərbaycan dilində, mobil-first, animasiyalı, Supabase ilə dinamik məzmunlu.

## Texnologiyalar

| Sahə | Seçim |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack, Cache Components) |
| Dil | TypeScript (strict) |
| Stil | **Tailwind CSS v4** + öz dizayn sistemi (`src/app/globals.css`) |
| Yumuşaq sürüşmə | **Lenis** (`darkroomengineering/lenis`) |
| Animasiyalar | **GSAP** + ScrollTrigger (hero daxil etməsi, parallax, sayğac) |
| Karusel | **Embla Carousel** (siçan/ toxunma / ox düymələri) |
| İkonlar | **Lucide** + əl ilə çəkilmiş brend ikonları |
| Backend | **Supabase** (PostgreSQL + RLS + Storage) |
| Şriftlər | Fontsource: *Inter Variable* (mətn) + *Fraunces Variable* (başlıqlar) |

## Quraşdırma

```bash
npm install
cp .env.example .env.local   # dəyərlər artıq doldurulub
npm run dev                   # və npm run build && npm start
```

### Mühit dəyərləri (`.env.example`)

| Dəyər | Təsvir |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase layihə URL-i |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publik (brauzer) açar — service_role açarı heç vaxt frontend-ə qoyulmur |
| `NEXT_PUBLIC_SITE_URL` | Kanonik ünvan (SEO/Open Graph) |
| `NEXT_PUBLIC_IMAGE_UNOPTIMIZED` | `1` — şəkillər serverdən keçmədən birbaşa yüklənir (oflayn mühitlər). İstehsalda silin → `next/image` optimallaşdırması işləyir. |

## Supabase

Layihə: `ai-tehsil` (`imzjeqmhvtfotvlzzsvf`, eu-central-1).
Sxem və seed: **`supabase/schema.sql`** (artıq migration kimi icra olunub).

### Cədvəllər

| Cədvəl | Təyinat | Public oxu (RLS) |
| --- | --- | --- |
| `news` | Xəbərlər və elanlar (`is_published = true`) | yalnız dərc olunmuşlar |
| `exams` | İmtahanlar (`category`: `ayliq` / `qebul`) | bütün sətirlər |
| `results` | Nəticə şəkilləri (`category`: `qebul`, `olimpiada`, `sabahin_alimleri`) | bütün sətirlər |
| `gallery` | Qalereya (gələcək yükləmələr üçün) | bütün sətirlər |

### Storage

Bucket-lar: `news`, `results`, `gallery` (hamısı publik oxunur; yükləmə yalnız
Dashboard istifadəçisi — `authenticated` rol — üçün açıqdır).

### Məzmun idarəsi (admin panel yoxdur)

Sahib məzmunu birbaşa **Supabase Dashboard → Table Editor** üzərindən idarə edir:

- **Xəbər**: `news` sətri — `title`, `slug` (unikal, URL), `excerpt`, `content`,
  `cover_image` (bucket fayl yolu və ya tam URL), `published_at`,
  `is_published`, `linked_exam_id` (opsional bağlı imtahan).
  `content` formatı: boş sətir ilə paraqraflar, `## ` ilə alt başlıq, `- ` ilə siyahı.
- **İmtahan**: `exams` sətri — `title`, `description`, `exam_date`,
  `target_grades`, `category='ayliq'`, `registration_open`.
- **Nəticə**: `results` sətri — `image_url`, `category`, `display_order`, `title`.
- **Qalereya**: `gallery` sətri.

> Qeyd: Seed olunmuş aylıq imtahan və ona bağlı xəbər **nümunə** məlumatdır —
> redaktə və ya silmək Dashboard-dan mümkündür. Qəbul imtahanı afişi və Google
  Form bağlantısı sayt kodunda statikdir (spesifikasiyaya uyğun dəqiq dəyərlər).

## Səhifə marşrutları

| Marşrut | Təsvir |
| --- | --- |
| `/` | Ana səhifə: hero (video), haqqımızda, dərslər/tədbirlər (video modal), 3 nəticə karuseli, xəbər önizləməsi, əlaqə zolağı |
| `/imtahanlar` | Liseyə qəbul imtahanı (afiş + Google Form) + aylıq sınaq imtahanları (Supabase) + WhatsApp qeydiyyat formu |
| `/xeberler` | Bütün dərc olunmuş xəbərlər |
| `/xeberler/[slug]` | Xəbər detayı (bağlı imtahan bloku ilə) |
| `/elaqe` | Telefonlar (tel:), WhatsApp, Instagram, TikTok, Google Maps |

## Performans və əlçatanlıq

- Hero video `preload="metadata"`, önizləmə videoları yalnız görünəndə yüklənir
  və görünməyəndə dayanır; modal yalnız açılanda tam yüklənir.
- Şəkillər `loading="lazy"` + `decoding="async"` + zədələnmə fallback-i.
- Skeleton və boş vəziyyət komponentləri; xəta sərhədləri (`error.tsx`).
- `prefers-reduced-motion`: Lenis/GSAP və bütün animasiyalr deaktiv olur.
- Skip-link, `aria-*` etiketləri, semantik HTML, AZ dilində bütün mətn.
- SEO: səhifə başlıqları, description, canonical, Open Graph, Twitter card,
  `sitemap.xml`, `robots.txt`, JSON-LD (`EducationalOrganization`).

## Test

```bash
npm run lint    # ESLint (react-hooks / Next qaydaları) — təmiz
npm run build   # TypeScript + statik prerender — uğurlu
```

- WhatsApp mesajı: `src/lib/whatsapp.ts` — `wa.me/994772202021?text=...`
  (URL-encoded, valideyn göndərməni özü təsdiqləyir; şəxsi məlumat saxlanılmır).
- Google Form: `site.googleForm` → yeni tabda açılır.

## Yerləşdirmə (Deploy)

1. GitHub repozitoriyasını Vercel (və ya hər hansı Node host)-ə bağlayın.
2. Mühit dəyərlərini təyin edin (`.env.example` — `NEXT_PUBLIC_SITE_URL` real
   domenlə, `NEXT_PUBLIC_IMAGE_UNOPTIMIZED` silinməlidir).
3. Supabase layihəsi açıq olmalıdır (publik oxu üçün kifayətdir; server-side
   açar lazım deyil — bütün məlumat brauzerdən RLS ilə oxunur).
4. `npm run build && npm start` (və ya Vercel avtomatik).

## Anbarda olan dəyişikliklər

- `src/lib/content.ts` — statik mətnlər, videolar, əlaqə, naviqasiya.
- `src/app/globals.css` — dizayn tokenləri və komponent üslubları.
- `supabase/schema.sql` — tam sxem + seed (sənədləmə).
