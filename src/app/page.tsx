import dynamic from "next/dynamic";
import { CursorGlow } from "@/components/cursor-glow";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  DrdoSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections";

const ThreeBackground = dynamic(() => import("@/components/three-background").then((mod) => mod.ThreeBackground), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <CursorGlow />
      <ThreeBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <DrdoSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <footer className="relative z-10 border-t border-[var(--border)] px-5 py-8 text-center text-sm text-[var(--muted)]">
        Built for enterprise automation, accessibility, and scalable engineering workflows.
      </footer>
    </SmoothScroll>
  );
}
