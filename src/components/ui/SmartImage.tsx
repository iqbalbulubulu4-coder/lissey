"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/cn";

type SmartImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
};

/**
 * next/image qabığı — yüklənmədikdə/zədələndikdə nəzərəçarpan
 * ehtiyat görünüş (fallback) göstərir.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
  width,
  height,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-3 bg-ink-700 p-6 text-center text-mist",
          className,
        )}
      >
        <ImageOff size={26} aria-hidden="true" className="opacity-70" />
        <span className="max-w-[16rem] text-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("object-cover", imgClassName)}
      onError={() => setFailed(true)}
    />
  );
}
