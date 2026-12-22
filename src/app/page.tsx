"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import GitHubDashboard from "@/components/GitHubDashboard";
import ProjectLab from "@/components/ProjectLab";
import ArchitectureLab from "@/components/ArchitectureLab";
import SkillExplorer from "@/components/SkillExplorer";
import ContactSection from "@/components/ContactSection";
import { PROFILE_INFO } from "@/data/portfolioData";
import { useGitHubData } from "@/hooks/useGitHubData";

export default function HomePage() {
  const gh = useGitHubData();

  return (
    <div className="min-h-screen bg-[#05070b] text-slate-100 overflow-x-hidden">
      <Navbar isLive={gh.isLive} />

      <main>
        <HeroSection gh={gh} />
        <InteractiveTerminal gh={gh} />
        <GitHubDashboard gh={gh} />
        <ProjectLab />
        <ArchitectureLab />
        <SkillExplorer />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <span>
            © 2026 {PROFILE_INFO.name} ({PROFILE_INFO.company})
          </span>
          <span>Built with Next.js, TypeScript, Tailwind CSS &amp; Live GitHub REST API</span>
        </div>
      </footer>
    </div>
  );
}
