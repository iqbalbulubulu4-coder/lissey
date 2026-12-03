import { Inbox } from "lucide-react";
import { cn } from "@/lib/cn";

type EmptyStateProps = {
  title: string;
  text?: string;
  dark?: boolean;
  className?: string;
};

/** Boş və ya xəta vəziyyəti — nəticə/xəbər/imtahan siyahıları üçün. */
export function EmptyState({ title, text, dark = false, className }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center justify-center rounded-md border border-dashed px-6 py-14 text-center",
        dark
          ? "border-white/20 bg-white/[0.03] text-paper"
          : "border-ink/20 bg-paper-2/60 text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "grid h-12 w-12 place-items-center rounded-full",
          dark ? "bg-white/10 text-gold-3" : "bg-ink/8 text-gold",
        )}
      >
        <Inbox size={20} aria-hidden="true" />
      </span>
      <p className="display mt-5 text-xl">{title}</p>
      {text && (
        <p className={cn("mt-2 max-w-md text-sm leading-relaxed", dark ? "text-mist" : "muted")}>
          {text}
        </p>
      )}
    </div>
  );
}
