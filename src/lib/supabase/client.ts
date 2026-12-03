import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { R2_BASE } from "@/lib/content";

let client: SupabaseClient | null = null;

/**
 * Brauzer üçün Supabase klientı (anon/publishable açar).
 * Şəxsi məlumat saxlanılmır — yalnız published xəbər, ictimai imtahan,
 * nəticə və qalereya sətirləri oxunur (RLS ilə qorunur).
 */
export function getSupabase(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key || key === "PUBLISHABLE_KEY_PLACEHOLDER") {
    throw new Error(
      "Supabase mühit dəyərləri təyin olunmayıb (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).",
    );
  }

  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (...args) => fetch(...args) },
    });
  }
  return client;
}

/**
 * Şəkil ünvanını həll edir: tam URL olduğu kimi qalır, əks halda
 * Supabase Storage bucket public ünvanına çevrilir.
 */
export function resolveImageUrl(
  url: string | null | undefined,
  bucket?: "news" | "results" | "gallery",
): string | null {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!bucket || !base) return null;
  const clean = url.replace(/^\/+/, "");
  return `${base}/storage/v1/object/public/${bucket}/${clean}`;
}

/** Xarici R2 ünvanını lazımdırsa vahid nöqtədən qaytarmaq üçün (testlər). */
export function r2Url(path: string): string {
  return `${R2_BASE}/${path.replace(/^\/+/, "")}`;
}
