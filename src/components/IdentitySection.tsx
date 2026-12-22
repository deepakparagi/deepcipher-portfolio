"use client";

import { motion } from "framer-motion";
import { PROFILE_INFO } from "@/data/portfolioData";

export default function IdentitySection({ reducedMotion }: { reducedMotion: boolean }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section
      id="identity"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            02 // Identity
          </div>

          <div className="relative overflow-hidden aspect-[4/4.6] bg-[#0a0c12] border border-white/[0.08]">
            <img
              src={`${basePath}/images/deepak-portrait.jpg`}
              alt="Deepak Paragi"
              className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040508] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-slate-300">
              <span>@{PROFILE_INFO.username}</span>
              <span className="text-cyan-300">{PROFILE_INFO.location}</span>
            </div>
          </div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-8 space-y-8"
        >
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            Architecting practical{" "}
            <span className="text-slate-400 font-normal">AI systems</span> from
            Python ML backends to interactive web interfaces.
          </h2>

          <div className="grid sm:grid-cols-2 gap-8 text-slate-300 text-base leading-relaxed font-light pt-2">
            <p>
              I focus on building grounded, usable AI software in{" "}
              <span className="text-white font-medium">Python</span>—including{" "}
              <span className="text-white font-medium">
                Retrieval-Augmented Generation (RAG)
              </span>{" "}
              pipelines with ChromaDB, Sentence-Transformers, and local Ollama
              inference, as well as LLM-powered orchestration via OpenAI and
              Claude APIs.
            </p>
            <p>
              Across <span className="text-white font-medium">DeepCipher Studio</span>{" "}
              and my open repositories, I pair machine learning services in{" "}
              <span className="text-white font-medium">FastAPI</span> and{" "}
              <span className="text-white font-medium">Flask</span> with
              production{" "}
              <span className="text-white font-medium">
                Next.js, TypeScript, and Three.js
              </span>{" "}
              frontends backed by PostgreSQL and MySQL.
            </p>
          </div>

          <div className="pt-6 border-t border-white/[0.07] grid sm:grid-cols-3 gap-6 font-mono text-xs">
            <div>
              <div className="text-slate-500 uppercase tracking-widest mb-1.5">
                Primary Focus
              </div>
              <div className="text-slate-200">
                LLMs · RAG · ML Pipelines · FastAPI
              </div>
            </div>
            <div>
              <div className="text-slate-500 uppercase tracking-widest mb-1.5">
                Studio
              </div>
              <div className="text-slate-200">{PROFILE_INFO.company}</div>
            </div>
            <div>
              <div className="text-slate-500 uppercase tracking-widest mb-1.5">
                Academic Path
              </div>
              <div className="text-slate-200">
                {PROFILE_INFO.education.join(" · ")}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
