"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";
import { ExperiencePrefs } from "@/hooks/useExperiencePrefs";
import WebGLBoundary from "@/components/WebGLBoundary";
import MagneticButton from "@/components/MagneticButton";

const NeuralCoreScene = dynamic(() => import("@/components/three/NeuralCoreScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-40 h-40 rounded-full border border-cyan-400/20 animate-pulse" />
    </div>
  ),
});

function StaticCoreFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="w-64 h-64 rounded-full border border-cyan-400/20 flex items-center justify-center">
        <div className="w-44 h-44 rounded-full border border-indigo-500/30 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-violet-500/20 border border-slate-400/20" />
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ prefs }: { prefs: ExperiencePrefs }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 1;
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / h)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="intro"
      className="relative min-h-screen w-full overflow-hidden flex items-center pt-20 pb-16 px-5 sm:px-6 lg:px-12 hairline-grid"
    >
      {/* Atmospheric obsidian lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[36rem] h-[36rem] rounded-full bg-indigo-600/12 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[30rem] h-[30rem] rounded-full bg-cyan-500/10 blur-[140px]" />

      {/* Right / Background 3D Neural Core Canvas */}
      <div className="absolute inset-0 lg:left-[28%] z-0 opacity-90">
        {prefs.mounted && prefs.webglSupported ? (
          <WebGLBoundary fallback={<StaticCoreFallback />}>
            <NeuralCoreScene
              isMobile={prefs.isMobile}
              reducedMotion={prefs.reducedMotion}
              scrollProgress={scrollProgress}
              pulseTrigger={pulseCount}
            />
          </WebGLBoundary>
        ) : (
          <StaticCoreFallback />
        )}
      </div>

      {/* Subtle radial gradient behind typography for crisp legibility */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#040508] via-[#040508]/85 to-transparent z-10" />

      <div className="pointer-events-none relative z-20 max-w-7xl mx-auto w-full">
        <motion.div
          initial={prefs.reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full max-w-2xl space-y-7 sm:space-y-8 min-w-0"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-slate-400">
            <span className="w-8 h-px bg-cyan-400/60" />
            <span>DeepCipherAI · Research &amp; Systems</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs sm:text-sm tracking-[0.22em] sm:tracking-[0.28em] uppercase text-cyan-300">
              {PROFILE_INFO.name}
            </p>
            <h1 className="font-display text-[1.95rem] sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.98] break-words">
              AI ENGINEER
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-200 to-indigo-300">
                {PROFILE_INFO.headline}
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl font-light">
            {PROFILE_INFO.subline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              href="#work"
              className="inline-flex items-center gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white text-[#040508] text-xs font-mono font-semibold uppercase tracking-widest hover:bg-cyan-200"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-slate-200 text-xs font-mono uppercase tracking-widest hover:border-cyan-400/60 hover:text-white"
            >
              GitHub Profile
              <ArrowUpRight className="w-4 h-4 text-cyan-300" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator + Interactive 3D Control */}
      <div className="absolute bottom-8 left-5 right-5 sm:left-6 sm:right-6 lg:left-12 lg:right-12 max-w-7xl mx-auto z-20 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="w-px h-8 bg-gradient-to-b from-cyan-400/80 to-transparent" />
          <span>Scroll to Enter Lab</span>
        </div>

        <button
          type="button"
          onClick={() => setPulseCount((c) => c + 1)}
          className="pointer-events-auto inline-flex items-center gap-2 text-cyan-300/90 hover:text-cyan-200 transition-colors cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>Pulse Core{pulseCount > 0 ? ` (${pulseCount})` : ""} · Drag to Orbit</span>
        </button>
      </div>
    </section>
  );
}
