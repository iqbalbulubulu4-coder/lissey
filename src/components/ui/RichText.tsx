import type { ReactNode } from "react";

/**
 * Xəbər mətnini təhlükəsiz şəkildə render edir.
 * Format: boş sətir ilə paragraflar, "## " ilə alt başlıq, "- " ilə siyahı.
 * HTML saxlanılmır və icra olunmur.
 */
export function RichText({ content }: { content: string | null | undefined }): ReactNode {
  if (!content || !content.trim()) return null;

  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="display h3 pt-4">
              {block.slice(3).trim()}
            </h2>
          );
        }

        const lines = block.split("\n").filter(Boolean);
        const isList = lines.every((l) => l.trim().startsWith("- ") || l.trim().startsWith("• "));

        if (isList) {
          return (
            <ul key={i} className="space-y-3 pl-1">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3 leading-relaxed text-slate">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{line.replace(/^[-•]\s*/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i} className="text-[1.05rem] leading-[1.8] text-slate">
            {lines.join(" ")}
          </p>
        );
      })}
    </div>
  );
}
