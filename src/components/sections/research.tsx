import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { COMMUNITY, MEMBERSHIPS } from "@/data/community";
import { NOW } from "@/data/now";

/**
 * Current research and study, then community involvement. The "updated" stamp
 * is shown on purpose: a dated claim of currency is one a reader can judge.
 */
export function ResearchSection() {
  const featured =
    NOW.items.find((item) => item.label === "Research") ?? NOW.items[0];
  const rest = NOW.items.filter((item) => item !== featured);
  const ledger = [
    ...COMMUNITY,
    { role: "Member", detail: MEMBERSHIPS.join(", ") },
  ];

  return (
    <Section id="research" labelledBy="research-heading">
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Currently"
            title="Research and current focus"
            titleId="research-heading"
          />
          <p className="shrink-0 font-mono text-xs text-muted">
            Updated <time dateTime={NOW.updated}>{NOW.updatedLabel}</time>
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="band-dark flex flex-col justify-center rounded-2xl border border-border p-7 sm:p-10">
            <h3 className="self-start rounded bg-accent-solid px-2.5 py-1 font-mono text-xs font-semibold text-white">
              {featured.label}
            </h3>
            <p className="mt-6 text-xl font-bold leading-snug tracking-[-0.01em] text-foreground sm:text-2xl">
              {featured.text}
            </p>
          </article>
          <div className="flex flex-col gap-6">
            {rest.map((item) => (
              <article key={item.label} className="card flex-1 p-6">
                <h3 className="font-bold text-foreground">{item.label}</h3>
                <p className="mt-2 leading-relaxed text-foreground-2">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="mt-16 border-t border-border pt-12">
        <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-foreground sm:text-3xl">
          Community and engagements
        </h3>
        <div className="card mt-6 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-band font-mono text-xs text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Role
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Initiative
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ledger.map((entry) => (
                <tr key={entry.role} className="align-top">
                  <th
                    scope="row"
                    className="px-5 py-4 font-bold text-foreground sm:w-48"
                  >
                    {entry.role}
                  </th>
                  <td className="px-5 py-4 text-foreground-2">{entry.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </Section>
  );
}
