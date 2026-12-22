"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if blocked
    }
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="space-y-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
          08 // Contact
        </div>

        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.02] max-w-4xl">
          HAVE AN INTERESTING{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300">
            SYSTEM TO BUILD?
          </span>
        </h2>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${PROFILE_INFO.email}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#040508] font-mono text-xs font-semibold uppercase tracking-widest hover:bg-cyan-200 transition-colors"
          >
            {PROFILE_INFO.email}
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 font-mono text-xs uppercase tracking-widest text-slate-300 hover:border-cyan-400/60 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-cyan-300" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy Email"}
          </button>
        </div>

        <div className="pt-12 border-t border-white/[0.07] grid sm:grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
          <a
            href={PROFILE_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-2 text-slate-400 hover:text-white transition-colors"
          >
            <span>GITHUB</span>
            <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-cyan-300">
              @{PROFILE_INFO.username} <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={PROFILE_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-2 text-slate-400 hover:text-white transition-colors"
          >
            <span>LINKEDIN</span>
            <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-cyan-300">
              Deepak Paragi <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={PROFILE_INFO.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-2 text-slate-400 hover:text-white transition-colors"
          >
            <span>X / TWITTER</span>
            <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-cyan-300">
              @Deepak_Paragi <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href="https://deepcipher-studio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-2 text-slate-400 hover:text-white transition-colors"
          >
            <span>STUDIO</span>
            <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-cyan-300">
              DeepCipher Studio <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
