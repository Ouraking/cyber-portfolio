import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { HeroBackground } from "@/components/sections/hero-background";
import { Button } from "@/components/ui/button";
import { Headshot } from "@/components/ui/headshot";
import { SocialLinks } from "@/components/ui/social-links";
import { BUILDING } from "@/data/building";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/lib/site";

/** Position in the entrance sequence; `.animate-reveal-in` turns it into a delay. */
const step = (index: number) => ({ "--i": index }) as CSSProperties;

/** Three cards along the bottom of the hero: the lead case study, then two builds. */
function spotlights() {
  const lead = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
  const [lab, product] = BUILDING;
  return [
    {
      label: lead.category,
      title: lead.title,
      text: lead.outcome,
      href: `/work/${lead.slug}`,
      edge: "border-t-pillar-blue",
    },
    {
      label: "Self-hosted",
      title: lab.name,
      text: lab.description,
      href: "/#work",
      edge: "border-t-pillar-green",
    },
    {
      label: "Product",
      title: product.name,
      text: product.description,
      href: "/#work",
      edge: "border-t-pillar-amber",
    },
  ];
}

/** A Server Component: the canvas backdrop is the only client code in the hero. */
export function Hero() {
  return (
    <section
      className="band-dark relative isolate overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <HeroBackground />

      <div className="container-page pb-14 pt-12 sm:pb-20 sm:pt-20">
        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-4xl">
            <p
              className="animate-reveal-in inline-flex items-center gap-2.5 rounded-full border border-border bg-white/5 px-3.5 py-1.5 font-mono text-xs"
              style={step(0)}
            >
              <span
                className="size-2 shrink-0 rounded-full bg-pillar-green"
                aria-hidden="true"
              />
              Open to full-time roles
            </p>

            <h1
              id="hero-heading"
              className="animate-reveal-in mt-6 text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.25rem]"
              style={step(1)}
            >
              {SITE.headline.lead}{" "}
              <span className="underline decoration-brand decoration-4 underline-offset-8">
                {SITE.headline.emphasis}
              </span>
            </h1>

            <div className="animate-reveal-in mt-8 max-w-2xl" style={step(2)}>
              <p className="text-xl font-bold text-foreground sm:text-2xl">
                {SITE.name}
              </p>
              <p className="mt-2 leading-relaxed sm:text-lg">
                {SITE.primaryLine}. {SITE.positioning}
              </p>
            </div>

            <div
              className="animate-reveal-in mt-8 flex flex-wrap items-center gap-3"
              style={step(3)}
            >
              <Button size="lg" asChild>
                <Link href="/#work">
                  View work
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={SITE.resumeHref}>
                  <FileText aria-hidden="true" />
                  Resume
                </Link>
              </Button>
              <SocialLinks className="sm:ml-2" />
            </div>
          </div>
          <Headshot />
        </div>

        <ul
          className="animate-reveal-in mt-12 grid gap-4 sm:mt-16 md:grid-cols-3"
          style={step(4)}
        >
          {spotlights().map((card) => (
            <li key={card.title}>
              <Link
                href={card.href}
                className={`card card-lift group block h-full border-t-[3px] p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${card.edge}`}
              >
                <span className="flex items-center justify-between text-muted">
                  <span className="eyebrow">{card.label}</span>
                  <ArrowRight
                    className="size-4 transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 block font-bold text-foreground">
                  {card.title}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                  {card.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
