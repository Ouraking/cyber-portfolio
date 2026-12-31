"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

import { BrandMark } from "@/components/ui/brand-mark";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { PROJECTS } from "@/data/projects";
import { NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";

/** Contact is already the filled button beside these links, so it is not listed twice. */
const HEADER_LINKS = NAV_LINKS.filter((link) => link.id !== "contact");

/** The case study announced in the ribbon. */
const LEAD = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const toggleRef = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [observedId, setObservedId] = useState("");

  // Derived rather than cleared in an effect: off the home route there is no
  // active section.
  const activeId = isHome ? observedId : "";

  /*
   * Scroll-spy, on the home route only. The rootMargin collapses the viewport
   * to a single line 30% of the way down, so at most one section is active at
   * a time. Every section is observed, not just the linked ones: scrolling
   * into the hero or contact must clear the highlight rather than leave the
   * previous link lit.
   */
  useEffect(() => {
    if (!isHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setObservedId(current.target.id);
      },
      { rootMargin: "-30% 0px -70% 0px" }
    );

    document
      .querySelectorAll("main > section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // Escape closes the mobile menu and hands focus back to its toggle.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      {/* Utility ribbon. Scrolls away; only the header below it is sticky. */}
      <div className="band-dark border-b border-border print:hidden">
        <div className="container-page flex min-h-11 items-center justify-between gap-4 text-xs">
          <Link
            href={`/work/${LEAD.slug}`}
            className="group flex min-w-0 items-center gap-2.5 rounded py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="shrink-0 rounded-full bg-accent-solid px-2 py-0.5 font-mono font-semibold text-white">
              Capstone
            </span>
            <span className="truncate transition-colors group-hover:text-foreground">
              {LEAD.title}
            </span>
            <ArrowRight
              className="size-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-(--nav-bg) backdrop-blur-md print:hidden">
        <nav
          className="container-page flex h-18 items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <BrandMark />
            <span className="leading-none">
              <span className="block text-[1.0625rem] font-bold tracking-tight text-foreground">
                Koffi {SITE.shortName}
              </span>
              <span className="mt-1.5 block font-mono text-xs text-muted">
                {SITE.role}
              </span>
            </span>
          </Link>

          <ul className="hidden h-full items-stretch gap-7 lg:flex">
            {HEADER_LINKS.map((link) => (
              <li key={link.href} className="flex">
                <Link
                  href={link.href}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className="underline-grow flex items-center text-sm font-semibold text-foreground-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent aria-[current=true]:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Button variant="outline" asChild>
              <Link href={SITE.resumeHref}>Resume</Link>
            </Button>
            <Button asChild>
              <Link href="/#contact">Contact</Link>
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-strong text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Overlays the page rather than pushing it, so opening it never moves
            the anchor targets its own links scroll to. */}
        <nav
          id="mobile-nav"
          hidden={!mobileOpen}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-y border-border bg-background shadow-xl lg:hidden"
        >
          <ul className="container-page py-3">
            {HEADER_LINKS.map((link) => (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  className="block rounded py-3 font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="flex gap-3 pb-2 pt-4">
              <Button variant="outline" size="lg" className="flex-1" asChild>
                <Link href={SITE.resumeHref} onClick={closeMenu}>
                  Resume
                </Link>
              </Button>
              <Button size="lg" className="flex-1" asChild>
                <Link href="/#contact" onClick={closeMenu}>
                  Contact
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
