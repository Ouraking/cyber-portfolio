import Image from "next/image";
import { SITE } from "@/lib/site";

/**
 * Renders nothing until a photo exists. To enable it, drop a square image in
 * public/ and set `headshot` in lib/site.ts; no code change here. next/image
 * serves from the same origin, so the CSP's `img-src 'self'` covers it.
 */
export function Headshot() {
  if (!SITE.headshot) return null;

  return (
    <Image
      src={SITE.headshot.src}
      alt={SITE.headshot.alt}
      width={288}
      height={288}
      // Above the fold, so it should not wait for lazy-loading.
      priority
      sizes="(min-width: 1024px) 288px, 160px"
      className="size-40 shrink-0 rounded-2xl border border-border object-cover lg:size-72"
    />
  );
}
