import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Skeleton blok — yüklənmə vəziyyətləri üçün. */
export function Skeleton({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("skeleton", dark && "skeleton--dark", className)}
    />
  );
}

/** Nəticə karuseli üçün skeleton slayd. */
export function SkeletonSlide({ dark = true }: { dark?: boolean }) {
  return (
    <div className="embla__slide" style={{ "--slide-gap": "1rem" } as CSSProperties}>
      <div className="space-y-3">
        <Skeleton dark={dark} className="aspect-4/3 w-full" />
        <Skeleton dark={dark} className="h-3 w-2/3" />
      </div>
    </div>
  );
}

/** Xəbər kartı üçün skeleton. */
export function SkeletonNewsCard() {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-16/10 w-full" />
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-4/5" />
    </div>
  );
}
