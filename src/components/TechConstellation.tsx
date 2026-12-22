"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { SkillDomain, VERIFIED_SKILLS } from "@/data/portfolioData";
import { ExperiencePrefs } from "@/hooks/useExperiencePrefs";
import WebGLBoundary from "@/components/WebGLBoundary";

const SkillConstellationScene = dynamic(
  () => import("@/components/three/SkillConstellationScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-500">
        LOADING 3D CONSTELLATION...
      </div>
    ),
  }
);

const DOMAINS: Array<"All" | SkillDomain> = [
  "All",
  "Programming",
  "AI / ML",
  "GenAI / LLM",
  "Backend",
  "Frontend",
  "Databases",
  "Developer Tools",
];

function ConstellationFallback({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="p-6 flex flex-wrap gap-2 items-center justify-center h-full">
      {VERIFIED_SKILLS.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onSelect(s.id)}
          className={`px-3 py-1.5 font-mono text-xs border cursor-pointer ${
            selectedId === s.id
              ? "border-cyan-400 text-cyan-200 bg-cyan-400/10"
              : "border-white/10 text-slate-300"
          }`}
        >
          {s.name}
        </button>
      ))}
    </div>
  );
}

export default function TechConstellation({ prefs }: { prefs: ExperiencePrefs }) {
  const [selectedId, setSelectedId] = useState(VERIFIED_SKILLS[0].id);
  const [domain, setDomain] = useState<"All" | SkillDomain>("All");

  const activeSkill =
    VERIFIED_SKILLS.find((s) => s.id === selectedId) || VERIFIED_SKILLS[0];

  const domainSkills =
    domain === "All"
      ? VERIFIED_SKILLS
      : VERIFIED_SKILLS.filter((s) => s.domain === domain);

  return (
    <section
      id="constellation"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            06 // Technology Constellation
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            Verified Stack Topology
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl">
            Every node corresponds to real code in inspected repositories—distinguishing core engineering skills from technologies applied in specific builds.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DOMAINS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`px-3 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                domain === d
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* 3D Constellation Viewport */}
        <div className="lg:col-span-7 h-[390px] sm:h-[440px] relative overflow-hidden border-y border-white/[0.08] bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.06),transparent_72%)]">
          <div className="absolute top-4 left-2 sm:left-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            3D SPATIAL GRAPH · CLICK ANY NODE
          </div>
          {prefs.mounted && prefs.webglSupported ? (
            <WebGLBoundary
              fallback={<ConstellationFallback selectedId={selectedId} onSelect={setSelectedId} />}
            >
              <SkillConstellationScene
                selectedId={selectedId}
                activeDomain={domain}
                onSelect={setSelectedId}
                isMobile={prefs.isMobile}
                reducedMotion={prefs.reducedMotion}
              />
            </WebGLBoundary>
          ) : (
            <ConstellationFallback selectedId={selectedId} onSelect={setSelectedId} />
          )}
        </div>

        {/* Selected Node Spec + Quick Index */}
        <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-cyan-300 uppercase">{activeSkill.domain}</span>
              <span
                className={`px-2 py-0.5 border ${
                  activeSkill.tier === "Core Skill"
                    ? "border-cyan-400/40 text-cyan-200"
                    : "border-indigo-400/40 text-indigo-200"
                }`}
              >
                {activeSkill.tier}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              {activeSkill.name}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeSkill.description}
            </p>

            <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs">
              <div>
                <span className="font-mono text-slate-500">VERIFIED PROJECT: </span>
                <span className="font-mono text-indigo-300">{activeSkill.project}</span>
              </div>
              <div>
                <span className="font-mono text-slate-500">PRACTICAL USE: </span>
                <span className="text-slate-200">{activeSkill.practicalUse}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {domainSkills.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`px-2.5 py-1 font-mono text-xs border transition-colors cursor-pointer ${
                  s.id === activeSkill.id
                    ? "border-cyan-400 text-cyan-200 bg-cyan-400/10"
                    : "border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
