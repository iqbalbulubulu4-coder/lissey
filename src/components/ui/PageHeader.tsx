import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

/** Daxili səhifələr üçün qısa qaranlıq başlıq. */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: PageHeaderProps) {
  return (
    <header className="page-header noise">
      <div className="shell relative z-10">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Sayt yolu" className="mb-7 flex flex-wrap items-center gap-2 text-[0.68rem] font-medium tracking-[0.2em] text-mist uppercase">
            {crumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-gold-3">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-paper/85">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow text-gold-3">{eyebrow}</span>}
        <h1 className="display mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-mist">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
