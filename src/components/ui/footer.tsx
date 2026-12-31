import Link from "next/link";

import { BrandMark } from "@/components/ui/brand-mark";
import { SocialLinks } from "@/components/ui/social-links";
import { NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";

const LINK =
  "inline-block rounded py-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function Footer() {
  return (
    <footer className="band-dark border-t border-border bg-band print:hidden">
      <div className="container-page py-12">
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="font-bold text-foreground">{SITE.name}</p>
                <p className="font-mono text-xs text-muted">{SITE.location}</p>
              </div>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-xs text-success">
              <span
                className="size-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              No tracking scripts
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="eyebrow mb-2 text-foreground">On this site</p>
            <ul className="grid grid-cols-2 gap-x-6 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={SITE.resumeHref} className={LINK}>
                  Resume
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-3 text-foreground">Elsewhere</p>
            <SocialLinks />
          </div>
        </div>
        <p className="pt-6 font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
