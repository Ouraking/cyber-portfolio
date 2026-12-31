import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared section shell, so vertical rhythm and container width are defined
 * once. Sections alternate `background` and `band` instead of using dividers.
 */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  /** id of the heading that names this section. */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(className)}>
      <div className="container-page py-16 sm:py-24">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  titleId,
  description,
}: {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2
        id={titleId}
        className="mt-2 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-balance text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-foreground-2">{description}</p>
      )}
    </div>
  );
}
