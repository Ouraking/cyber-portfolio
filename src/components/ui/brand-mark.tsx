import { SITE } from "@/lib/site";

/** Monogram tile, paired with the wordmark in the header and footer. */
export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-solid font-mono text-xs font-semibold text-white"
    >
      {SITE.initials}
    </span>
  );
}
