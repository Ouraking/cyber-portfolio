import { DomainTabs } from "@/components/sections/domain-tabs";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionHeader } from "@/components/ui/section";

export function SkillsSection() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <ScrollReveal>
        <SectionHeader
          eyebrow="Engineering domains"
          title="One disciplined security standard across every layer"
          titleId="skills-heading"
        />
        <DomainTabs />
      </ScrollReveal>
    </Section>
  );
}
