import type { CSSProperties } from "react";
import { marqueeItems } from "@/lib/content";

/** Faktlara əsaslanan nazik lent — yalnız təsdiqlənmiş məlumatlar. */
export function Marquee() {
  return (
    <div
      className="marquee border-y border-ink/12 bg-paper-2/60 py-4"
      aria-hidden="true"
    >
      <div className="marquee__track" style={{ "--marquee-duration": "54s" } as CSSProperties}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <span
                key={`${half}-${item}`}
                className="flex items-center gap-10 pr-10 text-[0.7rem] font-semibold tracking-[0.26em] text-slate uppercase"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
