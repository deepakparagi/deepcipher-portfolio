"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X, CheckCircle2 } from "lucide-react";
import {
  PortfolioProject,
  ProjectCategory,
  VERIFIED_PROJECTS,
} from "@/data/portfolioData";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "AI / ML",
  "GenAI / LLM",
  "Full Stack",
  "Studio & Web",
];

function SpatialProjectPanel({
  project,
  onSelect,
  basePath,
  reducedMotion,
}: {
  project: PortfolioProject;
  onSelect: () => void;
  basePath: string;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7 });
  };

  return (
    <motion.article
      layout
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onClick={onSelect}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="group cursor-pointer border-t border-white/[0.09] py-8 grid lg:grid-cols-12 gap-8 items-center hover:border-cyan-400/50 transition-colors"
    >
      {/* Left index & meta */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-cyan-300">{project.index}</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400">{project.category}</span>
          <span className="text-slate-600">·</span>
          <span className="text-indigo-300">{project.status}</span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-200 transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-slate-300/90 leading-relaxed">{project.tagline}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-400 pt-1">
          {project.stack.slice(0, 5).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="pt-2 flex items-center gap-5 font-mono text-xs">
          <span className="text-cyan-300 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Open Case Study <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-slate-400 hover:text-white inline-flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            Source
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-indigo-300 hover:text-white inline-flex items-center gap-1"
            >
              Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Right spatial preview panel */}
      <div className="lg:col-span-7">
        <div className="relative aspect-[16/9] overflow-hidden bg-[#080a10] border border-white/[0.08] group-hover:border-cyan-400/35 transition-colors">
          {project.screenshot ? (
            <img
              src={`${basePath}${project.screenshot}`}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#0a0e18] via-[#070910] to-[#0b0d17]">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>ARCHITECTURE BLUEPRINT // {project.repoName}</span>
                <span className="text-cyan-300">MULTI-TIER SYSTEM</span>
              </div>
              <div className="grid grid-cols-3 gap-3 my-auto font-mono text-xs">
                <div className="p-3 border border-white/10 bg-black/30">
                  <div className="text-cyan-300 mb-1">WEB TIER</div>
                  <div className="text-slate-300 text-[11px]">Next.js 16 · Three.js</div>
                </div>
                <div className="p-3 border border-indigo-400/30 bg-black/30">
                  <div className="text-indigo-300 mb-1">CORE API</div>
                  <div className="text-slate-300 text-[11px]">Spring Boot 3 · MySQL</div>
                </div>
                <div className="p-3 border border-violet-400/30 bg-black/30">
                  <div className="text-violet-300 mb-1">ML / RAG</div>
                  <div className="text-slate-300 text-[11px]">FastAPI · ChromaDB · Ollama</div>
                </div>
              </div>
              <div className="font-mono text-[11px] text-slate-400">
                Includes eval_harness.py, test_rag_doc.py &amp; Docker Compose stack
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040508]/60 via-transparent to-transparent" />
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectShowcase({ reducedMotion }: { reducedMotion: boolean }) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const visible =
    filter === "All"
      ? VERIFIED_PROJECTS
      : VERIFIED_PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section
      id="work"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            04 // Selected Work
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            Verified Engineering Showcase
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl">
            Projects selected after auditing source repositories—using authentic deployments, real architecture notes, and verified screenshots.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                filter === cat
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-white/[0.09]">
        {visible.map((project) => (
          <SpatialProjectPanel
            key={project.id}
            project={project}
            basePath={basePath}
            reducedMotion={reducedMotion}
            onSelect={() => setSelected(project)}
          />
        ))}
      </div>

      {/* Note on README-only repository */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-slate-500">
        <span>
          Note: <span className="text-slate-300">Ai-Based-Energy-consumption-prediction</span> is currently a documented architecture/README concept on GitHub (source files not yet pushed) and is intentionally excluded from production-ready showcases.
        </span>
      </div>

      {/* Cinematic Case-Study Presentation Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#040508]/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="obsidian-surface max-w-4xl w-full p-6 sm:p-10 my-8 border border-white/15"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                    {selected.index} // {selected.category} · {selected.status}
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="p-2 border border-white/15 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selected.screenshot && (
                <div className="mt-6 border border-white/10 overflow-hidden bg-black">
                  <img
                    src={`${basePath}${selected.screenshot}`}
                    alt={selected.title}
                    className="w-full max-h-80 object-cover object-top"
                  />
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6 mt-6 text-sm">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 mb-2">
                    Problem Solved
                  </div>
                  <p className="text-slate-300 leading-relaxed">{selected.problem}</p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 mb-2">
                    System Architecture
                  </div>
                  <p className="text-slate-300 leading-relaxed">{selected.architecture}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2">
                    Verified Implementation
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selected.implementation}
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-slate-300">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-white/10 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:border-cyan-400"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#040508] font-mono text-xs font-semibold uppercase tracking-widest hover:bg-cyan-200"
                  >
                    Live Deployment
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
