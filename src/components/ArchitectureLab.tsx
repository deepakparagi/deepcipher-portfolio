"use client";

import { useState } from "react";
import { ArrowRight, Play, Cpu } from "lucide-react";
import { ARCHITECTURE_STAGES } from "@/data/portfolioData";

export default function ArchitectureLab() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_STAGES[0].id);
  const [simulating, setSimulating] = useState(false);

  const activeStage =
    ARCHITECTURE_STAGES.find((s) => s.id === activeId) || ARCHITECTURE_STAGES[0];

  const runSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    ARCHITECTURE_STAGES.forEach((stage, idx) => {
      setTimeout(() => {
        setActiveId(stage.id);
        if (idx === ARCHITECTURE_STAGES.length - 1) {
          setSimulating(false);
        }
      }, idx * 550);
    });
  };

  return (
    <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
            04 // Interactive AI Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            AI System Architecture Lab
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Click any stage below to inspect its contract, or run a live trace across the pipeline.
          </p>
        </div>

        <button
          type="button"
          onClick={runSimulation}
          disabled={simulating}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-500/15 border border-purple-400/40 text-purple-200 font-mono text-xs hover:bg-purple-500/25 disabled:opacity-50 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          {simulating ? "Tracing Request..." : "Simulate Pipeline Trace"}
        </button>
      </div>

      {/* Interactive 5-Node Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
        {ARCHITECTURE_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStage.id;
          return (
            <div key={stage.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0e172a] border-[#00ff9d] shadow-[0_0_24px_-6px_rgba(0,255,157,0.35)]"
                    : "glass-panel border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] mb-2">
                  <span className={isActive ? "text-[#00ff9d]" : "text-slate-500"}>
                    STAGE {stage.step}
                  </span>
                  <Cpu className={`w-3.5 h-3.5 ${isActive ? "text-[#00ff9d]" : "text-slate-600"}`} />
                </div>
                <div className="font-semibold text-sm text-white">{stage.shortLabel}</div>
                <div className="font-mono text-[11px] text-slate-400 mt-1 truncate">
                  {stage.protocols[0]}
                </div>
              </button>
              {idx < ARCHITECTURE_STAGES.length - 1 && (
                <ArrowRight className="hidden md:block w-4 h-4 text-slate-600 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {/* Stage Details Panel */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00ff9d]">
            <span>STAGE {activeStage.step}</span>
            <span className="text-slate-600">//</span>
            <span className="text-sky-300">{activeStage.title}</span>
          </div>
          <h3 className="text-2xl font-bold text-white">{activeStage.title}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{activeStage.purpose}</p>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
            <div className="font-mono text-xs text-purple-300 uppercase mb-1">
              Verified Implementation
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeStage.implementation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono text-xs text-slate-400 mr-1">Verified in:</span>
            {activeStage.usedIn.map((repo) => (
              <span
                key={repo}
                className="px-2.5 py-1 rounded-md bg-[#00ff9d]/10 border border-[#00ff9d]/30 font-mono text-xs text-[#00ff9d]"
              >
                {repo}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between bg-[#070a12] rounded-xl border border-slate-800 p-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-slate-400">STAGE PAYLOAD CONTRACT</span>
              <span className="font-mono text-[11px] text-sky-400">JSON / TRACE</span>
            </div>
            <pre className="font-mono text-xs text-[#00ff9d] overflow-x-auto leading-relaxed whitespace-pre-wrap">
              {activeStage.samplePayload}
            </pre>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap gap-2">
            {activeStage.protocols.map((proto) => (
              <span
                key={proto}
                className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300"
              >
                {proto}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
