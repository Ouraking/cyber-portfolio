import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PROJECTS } from "@/data/projects";
import { earnedCertifications } from "@/data/certifications";
import { EDUCATION } from "@/data/education";

/**
 * Large-number band. Every count is derived from the data layer, so a number
 * here can never disagree with the list it summarises.
 */
export function ProofStrip() {
  const degree = EDUCATION[0];
  const proof = [
    {
      value: String(earnedCertifications().length),
      label: "Certifications earned, from CompTIA and Rapid7 to Microsoft and AWS",
    },
    {
      value: String(PROJECTS.length),
      label: "Case studies published, each with its method and scope",
    },
    {
      value: degree.degreeShort,
      label: `${degree.field}, ${degree.institution}`,
    },
    { value: "0", label: "Tracking scripts on this site" },
  ];

  return (
    <section aria-label="Credentials at a glance" className="band-dark">
      <ScrollReveal className="container-page py-12 sm:py-16">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
          {proof.map((item, index) => (
            <li key={item.label} className="lg:px-6 lg:first:pl-0">
              <p
                className={`text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl ${
                  index % 2 === 0 ? "text-brand" : "text-foreground"
                }`}
              >
                {item.value}
              </p>
              <p className="mt-2 text-sm leading-snug">{item.label}</p>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
