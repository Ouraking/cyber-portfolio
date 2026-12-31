"use client";

import type { ReactNode } from "react";

import { useScrollReveal } from "@/lib/hooks/use-scroll-reveal";

/** Fades content up the first time it scrolls into view. */
export function ScrollReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
