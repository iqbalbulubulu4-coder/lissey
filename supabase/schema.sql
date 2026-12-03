-- ---------------------------------------------------------------------------
-- Mübariz Liseyi — Supabase sxemi
-- Bu fayl sənədləmə üçündür; layihədə artıq `create_site_schema` və
-- `seed_site_content` adlı migration-lar icra olunub. Yeni mühitdə bu faylı
-- birbaşa SQL Editor-də işə salmaq olar.
-- ---------------------------------------------------------------------------

-- ============================== CƏDVƏLLƏR ==================================

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  exam_date date,
  target_grades text,
  category text not null default 'ayliq' check (category in ('ayliq', 'qebul')),
  registration_open boolean not null default true,
  registration_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,          -- "## " alt başlıq, "- " siyahı, boş sətir = paraqraf
  cover_image text,      -- tam URL və ya "news" bucket-ında fayl yolu
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  linked_exam_id uuid references public.exams (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  title text,
  category text not null default 'qebul',  -- qebul | olimpiada | sabahin_alimleri
  image_url text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  image_url text not null,
  category text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ============================== İNDEKS ======================================

create index if not exists news_published_at_idx
  on public.news (published_at desc) where is_published;
create index if not exists news_linked_exam_idx on public.news (linked_exam_id);
create index if not exists exams_date_idx on public.exams (exam_date asc nulls last);
create index if not exists results_category_order_idx on public.results (category, display_order);
create index if not exists gallery_category_order_idx on public.gallery (category, display_order);

-- ============================== RLS =========================================

alter table public.news enable row level security;
alter table public.exams enable row level security;
alter table public.results enable row level security;
alter table public.gallery enable row level security;

-- Yalnız dərc olunmuş xəbərlər oxuna bilər
drop policy if exists "Published news are publicly readable" on public.news;
create policy "Published news are publicly readable" on public.news
  for select using (is_published = true);

-- İmtahan, nəticə və qalereya sətirləri ictimai oxuna bilər
drop policy if exists "Exams are publicly readable" on public.exams;
create policy "Exams are publicly readable" on public.exams
  for select using (true);

drop policy if exists "Results are publicly readable" on public.results;
create policy "Results are publicly readable" on public.results
  for select using (true);

drop policy if exists "Gallery is publicly readable" on public.gallery;
create policy "Gallery is publicly readable" on public.gallery
  for select using (true);

-- Yazma əməliyyatları yalnız Supabase Dashboard (postgres/sahib rol) və ya
-- xidmət açarı (service_role) üzərindən — publik yazma icazəsi YOXDUR.

-- ============================ STORAGE =======================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('news', 'news', true, 52428800, array['image/jpeg','image/png','image/webp','image/avif']),
  ('results', 'results', true, 52428800, array['image/jpeg','image/png','image/webp','image/avif']),
  ('gallery', 'gallery', true, 52428800, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;

drop policy if exists "Public read site image buckets" on storage.objects;
create policy "Public read site image buckets" on storage.objects
  for select using (bucket_id in ('news','results','gallery'));

drop policy if exists "Authenticated manage site image buckets" on storage.objects;
create policy "Authenticated manage site image buckets" on storage.objects
  for all to authenticated
  using (bucket_id in ('news','results','gallery'))
  with check (bucket_id in ('news','results','gallery'));

-- ============================== SEED ========================================
-- Nəticə şəkilləri (dəqiq sıra ilə) + nümunə aylıq imtahan və bağlı xəbər.
-- İmtahan/xəbər sətirləri NÜMUNƏDIR — sahibi Dashboard-dan redaktə/silə bilər.

do $$
begin
  if not exists (select 1 from public.results) then
    insert into public.results (title, category, image_url, display_order) values
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/654.jpg', 1),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/649.jpg', 2),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/646.2.jpg', 3),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/641.jpg', 4),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/637.jpg', 5),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/631.jpg', 6),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/622.jpg', 7),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/620.jpg', 8),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/611.jpg', 9),
      (null, 'qebul', 'https://pub-2f6528773a094d4395fc3660b0ba4486.r2.dev/609.jpg', 10);
  end if;

  if not exists (select 1 from public.exams where category = 'ayliq') then
    insert into public.exams (title, description, exam_date, target_grades, category, registration_open)
    values (
      'Aylıq sınaq imtahanı',
      'Aylıq sınaq imtahanında iştirak etmək üçün qeydiyyatdan keçin. Qeydiyyat valideyn tərəfindən WhatsApp vasitəsilə tamamlanır.',
      date '2026-12-19',
      '7-11',
      'ayliq',
      true
    );
  end if;

  if not exists (select 1 from public.news) then
    insert into public.news (title, slug, excerpt, content, cover_image, published_at, is_published, linked_exam_id)
    values (
      'Aylıq sınaq imtahanı qeydiyyatı başladı',
      'ayliq-sinaq-imtahani-qeydiyati',
      'Aylıq sınaq imtahanında iştirak üçün qeydiyyat açılıb. Form doldurulduqdan sonra qeydiyyat WhatsApp-da təsdiqlənir.',
      $news$Mübariz Liseyində aylıq sınaq imtahanları keçirilir.

## Qeydiyyat

Qeydiyyat üçün İmtahanlar səhifəsinə keçin və aşağıdakı məlumatları doldurun:

- Şagirdin adı və soyadı
- Valideynin əlaqə nömrəsi
- Şagirdin sinfi
- İmtahanın seçimi

Form göndərildikdən sonra WhatsApp-da hazır mesaj açılır — göndərməni valideyn təsdiqləyir. Şəxsi məlumatlar saytda saxlanılmır.$news$,
      null,
      now(),
      true,
      (select id from public.exams where category = 'ayliq' order by created_at desc limit 1)
    );
  end if;
end $$;
