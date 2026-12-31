import { WorkGrid } from "@/components/sections/work-grid";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section } from "@/components/ui/section";

export function WorkSection() {
  return (
    <Section id="work" labelledBy="work-heading" className="bg-band">
      <ScrollReveal>
        <WorkGrid />
      </ScrollReveal>
    </Section>
  );
}
