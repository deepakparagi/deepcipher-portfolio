"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Layers, X, CheckCircle2 } from "lucide-react";
import { PortfolioProject, ProjectCategory, VERIFIED_PROJECTS } from "@/data/portfolioData";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "AI / ML",
  "GenAI / LLM",
  "Full Stack",
  "Studio & Web",
];

export default function ProjectLab() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const visible =
    filter === "All"
      ? VERIFIED_PROJECTS
      : VERIFIED_PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff9d]">
            03 // Verified Builds
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            AI &amp; Engineering Project Lab
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Click any project card to inspect its problem statement, system architecture, and verified stack.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                filter === cat
                  ? "bg-[#00ff9d] text-slate-950 font-semibold"
                  : "glass-panel text-slate-300 hover:border-[#00ff9d]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelected(project)}
            className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 font-mono text-[11px] text-sky-300">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {project.status}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-[#00ff9d] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-mono text-slate-500 mt-0.5">{project.repoName}</p>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#00ff9d] inline-flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Inspect Architecture
                </span>
                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white inline-flex items-center gap-1"
                    aria-label={`${project.title} GitHub`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-700/80 shadow-2xl my-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#00ff9d]">
                    {selected.category} · {selected.period}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">{selected.title}</h3>
                  <p className="font-mono text-xs text-slate-400 mt-0.5">
                    github.com/deepakparagi/{selected.repoName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-xs text-sky-400 uppercase mb-1.5">
                    Problem Statement
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selected.problem}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-xs text-purple-300 uppercase mb-1.5">
                    System Architecture
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selected.architecture}</p>
                </div>

                <div>
                  <div className="font-mono text-xs text-[#00ff9d] uppercase mb-2">
                    Verified Implementation Highlights
                  </div>
                  <ul className="space-y-2">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#00ff9d] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-xs text-slate-400 uppercase mb-2">
                    Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800 flex flex-wrap gap-3">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Source Repository
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00ff9d] text-slate-950 text-sm font-semibold hover:bg-[#34ffa8] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Live Deployment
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
