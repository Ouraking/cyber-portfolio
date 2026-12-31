import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CertVault } from "@/components/sections/cert-vault";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { EDUCATION, hasEducationPlaceholders } from "@/data/education";
import { SITE } from "@/lib/site";

export function CredentialsSection() {
  return (
    <Section
      id="credentials"
      labelledBy="credentials-heading"
      className="bg-band"
    >
      <ScrollReveal>
        <SectionHeader
          eyebrow="Credentials"
          title="Education and certifications"
          titleId="credentials-heading"
          description={SITE.about}
        />

        {/* Deliberately loud: a plausible-looking blank would be worse. */}
        {hasEducationPlaceholders() && (
          <p
            className="mt-6 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 font-mono text-xs text-danger"
            role="note"
          >
            Placeholder content — fill in src/data/education.ts before deploying.
          </p>
        )}

        {/* The inner ids keep existing /#education and /#certs links working. */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          <div id="education" className="card p-6 sm:p-8 lg:col-span-5">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground">
              Degrees
            </h3>
            <ul className="mt-5 divide-y divide-border">
              {EDUCATION.map((entry) => (
                <li
                  key={entry.degree + entry.field}
                  className="py-5 first:pt-0 last:pb-0"
                >
                  <h4 className="font-bold leading-snug text-foreground">
                    {entry.degree}, {entry.field}
                  </h4>
                  <p className="mt-1 text-sm text-foreground-2">
                    {entry.institution}
                    {entry.location && ` · ${entry.location}`}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    <time dateTime={entry.end}>{entry.period}</time>
                  </p>
                  {entry.highlights.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-foreground-2 marker:text-brand">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  {entry.caseStudySlug && (
                    <Link
                      href={`/work/${entry.caseStudySlug}`}
                      className="mt-2 inline-flex items-center gap-1.5 rounded py-2 text-sm font-bold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Read the capstone case study
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div id="certs" className="card p-6 sm:p-8 lg:col-span-7">
            <h3 className="mb-5 text-xl font-bold tracking-[-0.02em] text-foreground">
              Certifications
            </h3>
            <CertVault />
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
