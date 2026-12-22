"use client";

import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IdentitySection from "@/components/IdentitySection";
import EngineeringLab from "@/components/EngineeringLab";
import ProjectShowcase from "@/components/ProjectShowcase";
import LiveSystemsSection from "@/components/LiveSystemsSection";
import TechConstellation from "@/components/TechConstellation";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ContactSection from "@/components/ContactSection";
import { PROFILE_INFO } from "@/data/portfolioData";
import { useExperiencePrefs } from "@/hooks/useExperiencePrefs";
import { useGitHubData } from "@/hooks/useGitHubData";

export default function HomePage() {
  const gh = useGitHubData();
  const prefs = useExperiencePrefs();

  return (
    <div className="min-h-screen bg-[#040508] text-[#e2e6f0] overflow-x-hidden">
      <CustomCursor reducedMotion={prefs.reducedMotion} />
      <Navbar isLive={gh.isLive} />

      <main>
        <HeroSection prefs={prefs} />
        <IdentitySection reducedMotion={prefs.reducedMotion} />
        <EngineeringLab prefs={prefs} />
        <ProjectShowcase reducedMotion={prefs.reducedMotion} />
        <LiveSystemsSection gh={gh} />
        <TechConstellation prefs={prefs} />
        <InteractiveTerminal gh={gh} />
        <ContactSection />
      </main>

      <footer className="border-t border-white/[0.07] py-8 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <span>
            © 2026 {PROFILE_INFO.name} · {PROFILE_INFO.company}
          </span>
          <span>Next.js · Three.js / R3F · TypeScript · GitHub REST API</span>
        </div>
      </footer>
    </div>
  );
}
