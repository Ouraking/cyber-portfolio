"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  SKILL_DOMAINS,
  TIER_LEGEND,
  TIER_RANK,
  type SkillDomain,
} from "@/data/skills";

/** A full bar is the top tier. */
const TOP_RANK = Math.max(...Object.values(TIER_RANK));

/** One colour per domain, in list order. */
const COLORS = ["orange", "green", "blue", "cyan", "amber", "violet"].map(
  (name) => `var(--color-pillar-${name})`
);

function DomainPanel({ domain, color }: { domain: SkillDomain; color: string }) {
  return (
    <>
      <div className="lg:col-span-5">
        <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl">
          {domain.title}
        </h3>
        <p className="mt-3 text-lg text-foreground-2">{domain.subtitle}</p>
        <p className="mt-8 text-sm font-bold text-foreground">
          How to read the ratings
        </p>
        <dl className="mt-3 space-y-2 text-sm">
          {TIER_LEGEND.map(({ tier, meaning }) => (
            <div key={tier} className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-foreground">
                {tier}
              </dt>
              <dd className="text-foreground-2">{meaning}</dd>
            </div>
          ))}
        </dl>
        {domain.caseStudySlug && (
          <Link
            href={`/work/${domain.caseStudySlug}`}
            className="mt-6 inline-flex items-center gap-2 rounded py-2 text-sm font-bold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Read a related case study
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className="band-dark overflow-hidden rounded-2xl border border-border shadow-xl lg:col-span-7">
        <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-3.5 font-mono text-xs text-muted">
          <span>{domain.title}</span>
          <span>Self-assessed</span>
        </div>
        <ul className="space-y-4 p-5 sm:p-6">
          {domain.skills.map((skill) => (
            <li key={skill.name}>
              <div className="flex items-baseline justify-between gap-3 font-mono text-[0.8125rem]">
                <span className="text-foreground">{skill.name}</span>
                <span className="shrink-0 text-xs text-muted">{skill.tier}</span>
              </div>
              {/* Decorative: the tier word above carries the meaning. */}
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(TIER_RANK[skill.tier] / TOP_RANK) * 100}%`,
                    background: color,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/**
 * Tabs following the ARIA pattern: one tab stop, arrow keys to move. Every
 * panel stays in the DOM so the content is there for search engines and for
 * readers without JavaScript (see globals.css).
 */
export function DomainTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = SKILL_DOMAINS.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Security domains"
        onKeyDown={onKeyDown}
        className="mb-10 mt-8 flex flex-wrap gap-x-6 border-b border-border"
      >
        {SKILL_DOMAINS.map((domain, index) => (
          <button
            key={domain.title}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`domain-tab-${index}`}
            aria-controls={`domain-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            style={{ "--tab-color": COLORS[index] } as CSSProperties}
            className="underline-grow flex min-h-12 cursor-pointer items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-selected:text-foreground"
          >
            <span
              className="size-2.5 rounded-full"
              style={{ background: COLORS[index] }}
              aria-hidden="true"
            />
            {domain.title}
          </button>
        ))}
      </div>

      {SKILL_DOMAINS.map((domain, index) => (
        <div
          key={domain.title}
          role="tabpanel"
          id={`domain-panel-${index}`}
          aria-labelledby={`domain-tab-${index}`}
          tabIndex={0}
          hidden={index !== active}
          className="mb-6 grid items-start gap-8 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-8 focus-visible:ring-offset-background lg:grid-cols-12 lg:gap-12"
        >
          <DomainPanel domain={domain} color={COLORS[index]} />
        </div>
      ))}
    </>
  );
}
