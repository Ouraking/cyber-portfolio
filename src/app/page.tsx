import { ContactSection } from "@/components/sections/contact";
import { CredentialsSection } from "@/components/sections/credentials";
import { Hero } from "@/components/sections/hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { ResearchSection } from "@/components/sections/research";
import { SkillsSection } from "@/components/sections/skills";
import { WorkSection } from "@/components/sections/work";

/**
 * Home page. The hero, metrics and contact bands are always dark; the sections
 * between them alternate white and grey (see globals.css).
 *
 * Sections own their ScrollReveal wrappers rather than being wrapped from
 * here: a transform on a wrapper becomes the containing block for any
 * `position: fixed` descendant, such as the toast in contact.tsx.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <SkillsSection />
      <ProofStrip />
      <WorkSection />
      <ResearchSection />
      <CredentialsSection />
      <ContactSection />
    </>
  );
}
