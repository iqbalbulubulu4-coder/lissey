/** Supabase cədvəl tipləri (public seçmə icazəsi olan sütunlar). */

export type NewsRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  published_at: string;
  is_published: boolean;
  linked_exam_id: string | null;
  created_at: string;
};

export type ExamCategory = "ayliq" | "qebul";

export type ExamRow = {
  id: string;
  title: string;
  description: string | null;
  exam_date: string | null;
  target_grades: string | null;
  category: ExamCategory;
  registration_open: boolean;
  registration_url: string | null;
  created_at: string;
};

export type ResultCategoryKey = "qebul" | "olimpiada" | "sabahin_alimleri";

export type ResultRow = {
  id: string;
  title: string | null;
  category: ResultCategoryKey | string;
  image_url: string;
  display_order: number;
  created_at: string;
};

export type GalleryRow = {
  id: string;
  title: string | null;
  image_url: string;
  category: string | null;
  display_order: number;
  created_at: string;
};
