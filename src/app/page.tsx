import TerminalHero from "@/components/sections/TerminalHero";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <TerminalHero />
      <ProjectShowcase />
      <SkillsSection />
      <ContactSection />
      {/* Steps 8–9: SEO polish, Vercel config */}
    </>
  );
}
