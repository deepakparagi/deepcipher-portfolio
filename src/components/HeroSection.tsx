"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Terminal, Sparkles, MapPin } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";
import { GitHubState } from "@/hooks/useGitHubData";

const TYPING_TITLES = [
  "AI Systems Engineer",
  "GenAI & LLM Application Architect",
  "RAG Pipeline Builder (ChromaDB + Ollama)",
  "FastAPI & Next.js Full-Stack Developer",
];

export default function HeroSection({ gh }: { gh: GitHubState }) {
  const [titleIdx, setTitleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_TITLES[titleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting && charIdx < current.length) {
          setCharIdx((c) => c + 1);
        } else if (!deleting && charIdx === current.length) {
          setDeleting(true);
        } else if (deleting && charIdx > 0) {
          setCharIdx((c) => c - 1);
        } else {
          setDeleting(false);
          setTitleIdx((i) => (i + 1) % TYPING_TITLES.length);
        }
      },
      !deleting && charIdx === current.length ? 1600 : deleting ? 28 : 52
    );
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, titleIdx]);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex items-center tech-grid overflow-hidden"
    >
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#00ff9d]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-sky-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6 min-w-0"
        >
          <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 rounded-full glass-panel text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#00ff9d]">
              <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" />
              ONLINE
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300 inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              {PROFILE_INFO.location}
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-purple-300">{PROFILE_INFO.company}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            {PROFILE_INFO.name}
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9d] via-sky-400 to-purple-400 text-2xl sm:text-3xl lg:text-4xl font-semibold">
              {PROFILE_INFO.headline}
            </span>
          </h1>

          <div className="min-h-[2.25rem] flex items-center font-mono text-sm sm:text-lg text-sky-300 break-words">
            <span className="text-[#00ff9d] mr-2 shrink-0">&gt;</span>
            <span>{TYPING_TITLES[titleIdx].slice(0, charIdx)}</span>
            <span className="w-2 h-5 bg-[#00ff9d] ml-1 animate-pulse shrink-0" />
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            Building practical AI-powered applications and full-stack software systems—from{" "}
            <span className="text-white font-medium">ChromaDB + Ollama RAG pipelines</span> and{" "}
            <span className="text-white font-medium">Scikit-Learn NLP services</span> to{" "}
            <span className="text-white font-medium">FastAPI</span> backends and interactive{" "}
            <span className="text-white font-medium">Next.js / TypeScript</span> platforms.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00ff9d] text-slate-950 font-semibold text-sm hover:bg-[#34ffa8] transition-colors"
            >
              Explore Project Lab
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#terminal"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-slate-100 font-mono text-sm hover:border-[#38bdf8]/60 transition-colors"
            >
              <Terminal className="w-4 h-4 text-[#38bdf8]" />
              Launch Terminal
            </a>
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-slate-200 text-sm hover:border-slate-500 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Live GitHub mini-telemetry bar */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 max-w-lg">
            <div className="glass-panel rounded-xl p-2.5 sm:p-3 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">PUBLIC REPOS</div>
              <div className="text-lg sm:text-xl font-bold text-white mt-0.5">{gh.user.public_repos}</div>
            </div>
            <div className="glass-panel rounded-xl p-2.5 sm:p-3 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">LATEST PUSH</div>
              <div className="text-xs sm:text-sm font-mono text-[#00ff9d] mt-1 truncate">
                {gh.repos[0]?.name || "Student-portal"}
              </div>
            </div>
            <div className="glass-panel rounded-xl p-2.5 sm:p-3 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">STATUS</div>
              <div className="text-xs sm:text-sm font-mono text-sky-300 mt-1 truncate">
                {gh.isLive ? "Live Synced" : "Cached Sync"}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5 min-w-0"
        >
          <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00ff9d]" />
                OPERATOR IDENTITY // V2.6
              </span>
              <span className="font-mono text-[11px] text-[#38bdf8]">
                {gh.user.company || "DeepCipherAI"}
              </span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-800 aspect-[4/4.2] bg-slate-950">
              <img
                src={`${basePath}/images/deepak-portrait.jpg`}
                alt="Deepak Paragi"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#05070b] via-[#05070b]/80 to-transparent">
                <div className="font-mono text-xs text-[#00ff9d]">$ focus --active</div>
                <div className="text-sm text-slate-100 font-medium mt-0.5">
                  LLM Applications · RAG · FastAPI · Next.js
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
