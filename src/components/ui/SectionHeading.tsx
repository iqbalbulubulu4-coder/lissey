import type { ReactNode } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  index?: string;
  title: string;
  intro?: string;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
};

/** bölmə başlığı: eyebrow + iri display başlıq + optional intro/action. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  action,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-10 md:mb-16", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="min-w-0">
          {(eyebrow || index) && (
            <span className={cn("eyebrow", dark ? "text-gold-3" : "text-gold")}>
              {[index, eyebrow].filter(Boolean).join(" — ")}
            </span>
          )}
          <SplitHeading
            text={title}
            className={cn(
              "display h2 mt-5 max-w-3xl",
              dark ? "text-paper" : "text-ink",
            )}
          />
        </div>
        {action && <div className="shrink-0 pb-2">{action}</div>}
      </div>
      {intro && (
        <p className={cn("lede mt-6 max-w-2xl", dark && "text-mist!")}>{intro}</p>
      )}
    </Reveal>
  );
}
