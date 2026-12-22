"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Play } from "lucide-react";
import { ARCHITECTURE_STAGES } from "@/data/portfolioData";
import { ExperiencePrefs } from "@/hooks/useExperiencePrefs";
import WebGLBoundary from "@/components/WebGLBoundary";

const ArchitectureScene3D = dynamic(
  () => import("@/components/three/ArchitectureScene3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-500">
        INITIALIZING 3D PIPELINE...
      </div>
    ),
  }
);

function ArchitectureFallback({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="w-full h-full flex flex-wrap items-center justify-center gap-3 p-6">
      {ARCHITECTURE_STAGES.map((stage) => (
        <button
          key={stage.id}
          type="button"
          onClick={() => onSelect(stage.id)}
          className={`px-4 py-2.5 font-mono text-xs border transition-colors cursor-pointer ${
            selectedId === stage.id
              ? "border-cyan-400 text-cyan-200 bg-cyan-400/10"
              : "border-white/10 text-slate-300 bg-[#0b0e16]"
          }`}
        >
          {stage.step} · {stage.shortLabel}
        </button>
      ))}
    </div>
  );
}

export default function EngineeringLab({ prefs }: { prefs: ExperiencePrefs }) {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_STAGES[0].id);
  const [traceBoost, setTraceBoost] = useState(false);

  const stage =
    ARCHITECTURE_STAGES.find((s) => s.id === selectedId) || ARCHITECTURE_STAGES[0];

  const triggerTrace = () => {
    if (traceBoost) return;
    setTraceBoost(true);
    ARCHITECTURE_STAGES.forEach((s, idx) => {
      setTimeout(() => {
        setSelectedId(s.id);
        if (idx === ARCHITECTURE_STAGES.length - 1) {
          setTraceBoost(false);
        }
      }, idx * 650);
    });
  };

  return (
    <section
      id="lab"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            03 // The Engineering Lab (WebGL)
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            3D AI System Architecture
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl">
            Drag to orbit, hover to inspect, or click any 3D node along the 6-stage pipeline to explore how my RAG and LLM backends process requests.
          </p>
        </div>

        <button
          type="button"
          onClick={triggerTrace}
          disabled={traceBoost}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-200 font-mono text-xs uppercase tracking-widest hover:bg-cyan-400/20 disabled:opacity-50 cursor-pointer self-start md:self-auto"
        >
          <Play className="w-3.5 h-3.5" />
          {traceBoost ? "Tracing Pipeline..." : "Trace Signal Flow"}
        </button>
      </div>

      {/* 3D Interactive Canvas — seamless atmospheric chamber */}
      <div className="h-[400px] sm:h-[460px] w-full relative overflow-hidden mb-10 border-y border-white/[0.08] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_72%)]">
        <div className="absolute top-4 left-2 sm:left-4 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
          WEBGL PIPELINE · CLICK NODES OR DRAG TO ORBIT
        </div>

        {prefs.mounted && prefs.webglSupported ? (
          <WebGLBoundary
            fallback={<ArchitectureFallback selectedId={selectedId} onSelect={setSelectedId} />}
          >
            <ArchitectureScene3D
              selectedId={selectedId}
              onSelect={setSelectedId}
              traceBoost={traceBoost}
              isMobile={prefs.isMobile}
              reducedMotion={prefs.reducedMotion}
            />
          </WebGLBoundary>
        ) : (
          <ArchitectureFallback selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </div>

      {/* Stage Selector Strip + Architectural Spec */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            {ARCHITECTURE_STAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  item.id === stage.id
                    ? "border-cyan-400 text-cyan-200 bg-cyan-400/10"
                    : "border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {item.step} · {item.shortLabel}
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              {stage.step} — {stage.title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-2">
              {stage.purpose}
            </p>
          </div>

          <div className="border-l-2 border-indigo-500/60 pl-4 py-1">
            <div className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 mb-1">
              Repository Implementation
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{stage.implementation}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
            <span className="text-slate-500">VERIFIED IN</span>
            {stage.usedIn.map((repo) => (
              <span key={repo} className="text-slate-200">
                {repo}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8 space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>STAGE TELEMETRY</span>
            <span className="text-cyan-300">{stage.protocols.join(" · ")}</span>
          </div>
          <pre className="font-mono text-xs text-cyan-200/90 overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {stage.samplePayload}
          </pre>
        </div>
      </div>
    </section>
  );
}
