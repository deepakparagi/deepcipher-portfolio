"use client";

import { useState } from "react";
import { SkillItem, VERIFIED_SKILLS } from "@/data/portfolioData";

const CATEGORIES: Array<SkillItem["category"]> = [
  "Languages",
  "AI / GenAI / ML",
  "Backend & Databases",
  "Frontend & Motion",
  "Developer Tools",
];

export default function SkillExplorer() {
  const [selected, setSelected] = useState<SkillItem>(VERIFIED_SKILLS[0]);
  const [activeCat, setActiveCat] = useState<"All" | SkillItem["category"]>("All");

  const skills =
    activeCat === "All"
      ? VERIFIED_SKILLS
      : VERIFIED_SKILLS.filter((s) => s.category === activeCat);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff9d]">
            05 // Verified Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Interactive Skill Explorer
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Select any technology to inspect its verified repository usage and practical engineering application.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCat("All")}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer ${
              activeCat === "All"
                ? "bg-sky-400 text-slate-950 font-semibold"
                : "glass-panel text-slate-300"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer ${
                activeCat === cat
                  ? "bg-sky-400 text-slate-950 font-semibold"
                  : "glass-panel text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {skills.map((skill) => {
            const active = selected.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelected(skill)}
                onMouseEnter={() => setSelected(skill)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#0e172a] border-[#00ff9d] shadow-[0_0_20px_-8px_rgba(0,255,157,0.4)]"
                    : "glass-panel border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="font-semibold text-sm text-white">{skill.name}</div>
                <div className="font-mono text-[10px] text-slate-400 mt-1">
                  {skill.tier}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4 sticky top-24">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-sky-400 uppercase">
              {selected.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#00ff9d]/10 border border-[#00ff9d]/30 font-mono text-[11px] text-[#00ff9d]">
              {selected.tier}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white">{selected.name}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2 text-xs">
            <div>
              <span className="font-mono text-slate-400">VERIFIED PROJECT: </span>
              <span className="font-mono text-purple-300">{selected.project}</span>
            </div>
            <div>
              <span className="font-mono text-slate-400">PRACTICAL APPLICATION: </span>
              <span className="text-slate-200">{selected.application}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
