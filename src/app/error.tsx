"use client";

import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <span className="eyebrow text-gold">Xəta baş verdi</span>
      <h1 className="display mt-5 text-4xl md:text-5xl">
        Səhifəni yükləmək mümkün olmadı
      </h1>
      <p className="lede mt-5 max-w-md">
        Gözlənilməz bir xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.
      </p>
      {process.env.NODE_ENV === "development" && error?.message && (
        <pre className="mt-6 max-w-lg overflow-auto rounded bg-paper-2 px-4 py-3 text-left text-xs text-slate">
          {error.message}
        </pre>
      )}
      <button type="button" onClick={reset} className="btn btn--solid mt-9">
        <RotateCcw size={15} className="btn__icon" />
        Yenidən cəhd et
      </button>
    </div>
  );
}
