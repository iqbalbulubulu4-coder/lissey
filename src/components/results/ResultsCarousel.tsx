"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { ResultRow } from "@/lib/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Lightbox, type LightboxImage } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

export type CarouselStatus = "loading" | "ready" | "error";

type ResultsCarouselProps = {
  title: string;
  items: ResultRow[];
  status: CarouselStatus;
};

/**
 * Üfüqi nəticə karuseli: siçan sürükməsi, toxunma, ox düymələri,
 * vurğu (böyütmə) qalereyası.
 */
export function ResultsCarousel({ title, items, status }: ResultsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    containScroll: false,
    dragFree: false,
    skipSnaps: false,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [snapped, setSnapped] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const api = emblaApi;
    if (!api) return;
    const onSelect = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
      setSnapped(api.selectedScrollSnap());
    };
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    onSelect();
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const lightboxImages: LightboxImage[] = items.map((item, i) => ({
    src: item.image_url,
    alt: item.title ?? `${title} — ${i + 1}`,
  }));

  const handleIndexChange = useCallback((i: number) => setSelected(i), []);

  return (
    <div>
      {/* Başlıq + oxlar */}
      <div className="mb-7 flex items-end justify-between gap-6">
        <h3 className="display max-w-2xl text-[clamp(1.3rem,2.3vw,1.85rem)] text-paper">
          {title}
        </h3>
        {status === "ready" && items.length > 0 && (
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="mr-2 hidden text-[0.68rem] tracking-[0.2em] text-mist uppercase sm:block">
              {items.length} nəticə
            </span>
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
              aria-label={`${title} — əvvəlki`}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-paper transition hover:border-gold-2 hover:bg-gold-2 hover:text-ink disabled:opacity-30 disabled:hover:border-white/25 disabled:hover:bg-transparent disabled:hover:text-paper"
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              aria-label={`${title} — növbəti`}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-paper transition hover:border-gold-2 hover:bg-gold-2 hover:text-ink disabled:opacity-30 disabled:hover:border-white/25 disabled:hover:bg-transparent disabled:hover:text-paper"
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Vəziyyətlər */}
      {status === "loading" && (
        <div className="flex gap-4 overflow-hidden" aria-label="Yüklənir" role="status">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="min-w-0 flex-1 space-y-3">
              <Skeleton dark className="aspect-4/3 w-full" />
              <Skeleton dark className="h-3 w-2/3" />
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <EmptyState
          dark
          title="Nəticələr yüklənə bilmədi"
          text="Zəhmət olmasa bir az sonra yenidən cəhd edin."
        />
      )}

      {status === "ready" && items.length === 0 && (
        <EmptyState
          dark
          title="Hələlik nəticə yoxdur"
          text="Bu bölmə üzrə nəticələr əlavə olunduqda burada görünəcək."
        />
      )}

      {status === "ready" && items.length > 0 && (
        <div className="embla" ref={emblaRef}>
          <div
            className="embla__container"
            style={{ "--slide-gap": "1.1rem" } as CSSProperties}
          >
            {items.map((item, i) => (
              <div
                key={item.id}
                className={cn(
                  "embla__slide embla__slide--result",
                  i === snapped && "is-snapped",
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-label={`${item.title ?? title} — böyütmək üçün aç`}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-4/3 overflow-hidden rounded-md bg-ink-700">
                    <SmartImage
                      src={item.image_url}
                      alt={item.title ?? `${title} — ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 30vw"
                      className="absolute inset-0"
                      imgClassName="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/45"
                    >
                      <span className="grid h-12 w-12 scale-75 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                        <Maximize2 size={18} aria-hidden="true" />
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 rounded bg-ink/70 px-2 py-1 text-[0.62rem] tracking-[0.18em] text-paper"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  {item.title && (
                    <p className="mt-3 line-clamp-2 text-sm text-mist">{item.title}</p>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {selected !== null && lightboxImages.length > 0 && (
        <Lightbox
          images={lightboxImages}
          index={selected}
          onIndexChange={handleIndexChange}
          onClose={() => setSelected(null)}
          label={title}
        />
      )}
    </div>
  );
}
