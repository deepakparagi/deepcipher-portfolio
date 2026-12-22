"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { PROFILE_INFO, VERIFIED_PROJECTS, VERIFIED_SKILLS } from "@/data/portfolioData";
import { GitHubState } from "@/hooks/useGitHubData";

interface Entry {
  id: number;
  command?: string;
  lines: string[];
  tone?: "normal" | "accent" | "error";
}

const COMMANDS = ["help", "about", "skills", "projects", "github", "contact", "clear"];

export default function InteractiveTerminal({ gh }: { gh: GitHubState }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: 0,
      lines: [
        "DeepCipherAI Lab Shell v2.6 — connected to live GitHub REST API",
        "Type 'help' or click a quick command below to inspect Deepak's engineering environment.",
      ],
      tone: "accent",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const pushEntry = (command: string | undefined, lines: string[], tone: Entry["tone"] = "normal") => {
    setEntries((prev) => [...prev, { id: nextId.current++, command, lines, tone }]);
    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, 30);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((h) => [raw.trim(), ...h]);
    setHistIdx(-1);
    setInput("");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "help") {
      pushEntry(raw, [
        "Available commands:",
        "  help      - Show available commands",
        "  about     - Engineer background & focus",
        "  skills    - Verified AI/ML, backend & frontend stack",
        "  projects  - Featured verified repositories",
        "  github    - Live GitHub telemetry from api.github.com",
        "  contact   - Email, LinkedIn, GitHub & portfolio links",
        "  clear     - Clear terminal output",
      ]);
      return;
    }

    if (cmd === "about" || cmd === "whoami") {
      pushEntry(raw, [
        `${PROFILE_INFO.name} (@${PROFILE_INFO.username})`,
        `Role: ${PROFILE_INFO.role}`,
        `Org:  ${PROFILE_INFO.company} | Location: ${PROFILE_INFO.location}`,
        `Edu:  ${PROFILE_INFO.education.join(" · ")}`,
        "Focus: Practical RAG systems, LLM orchestration, FastAPI backends & Next.js apps.",
      ]);
      return;
    }

    if (cmd === "skills") {
      const grouped = new Map<string, string[]>();
      for (const sk of VERIFIED_SKILLS) {
        const list = grouped.get(sk.category) || [];
        list.push(sk.name);
        grouped.set(sk.category, list);
      }
      const lines = ["Verified skills (cross-checked against repository code):"];
      for (const [cat, items] of grouped.entries()) {
        lines.push(`  ${cat}: ${items.join(", ")}`);
      }
      pushEntry(raw, lines);
      return;
    }

    if (cmd === "projects") {
      const lines = VERIFIED_PROJECTS.slice(0, 6).map(
        (p, idx) =>
          `  [${idx + 1}] ${p.title} (${p.repoName}) — ${p.stack.slice(0, 4).join(", ")}${
            p.liveUrl ? ` | Live: ${p.liveUrl}` : ""
          }`
      );
      pushEntry(raw, ["Featured verified projects:", ...lines]);
      return;
    }

    if (cmd === "github") {
      const recent = gh.repos
        .slice(0, 4)
        .map((r) => `  • ${r.name} [${r.language || "Docs"}] — pushed ${r.pushed_at.slice(0, 10)}`);
      pushEntry(
        raw,
        [
          `GitHub User: @${gh.user.login} (${gh.isLive ? "LIVE API" : "Cached snapshot"})`,
          `Public Repos: ${gh.user.public_repos} | Stars: ${gh.totalStars} | Followers: ${gh.user.followers}`,
          "Recently updated repositories:",
          ...recent,
        ],
        "accent"
      );
      return;
    }

    if (cmd === "contact") {
      pushEntry(raw, [
        `Email:     ${PROFILE_INFO.email}`,
        `LinkedIn:  ${PROFILE_INFO.linkedinUrl}`,
        `GitHub:    ${PROFILE_INFO.githubUrl}`,
        `X:         ${PROFILE_INFO.twitterUrl}`,
        `Portfolio: ${PROFILE_INFO.portfolioUrl}`,
      ]);
      return;
    }

    pushEntry(raw, [`command not found: ${cmd}. Type 'help' to list supported commands.`], "error");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (histIdx + 1 < history.length) {
        const next = histIdx + 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx > 0) {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      } else {
        setHistIdx(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff9d]">
            01 // Interactive Shell
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Command-Centre Terminal
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-[#00ff9d]/60 font-mono text-xs text-slate-300 hover:text-[#00ff9d] transition-colors cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-4 py-3 bg-[#0c1220] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-xs text-slate-400 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#00ff9d]" />
              deepak@deepcipher-lab: ~
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            Tab: autocomplete · ↑↓: history
          </span>
        </div>

        <div
          ref={scrollRef}
          className="p-5 h-80 overflow-y-auto font-mono text-xs sm:text-sm space-y-4 bg-[#070a12]"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1.5">
              {entry.command && (
                <div className="text-slate-200 flex items-center gap-2">
                  <span className="text-[#00ff9d]">$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div
                className={
                  entry.tone === "error"
                    ? "text-rose-400 whitespace-pre-wrap"
                    : entry.tone === "accent"
                    ? "text-sky-300 whitespace-pre-wrap"
                    : "text-slate-300 whitespace-pre-wrap"
                }
              >
                {entry.lines.join("\n")}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-5 py-3.5 bg-[#0a0f1c] border-t border-slate-800 flex items-center gap-2 font-mono text-sm"
        >
          <span className="text-[#00ff9d] font-bold">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g., help, github, projects)..."
            aria-label="Interactive terminal input"
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded-md bg-[#00ff9d]/15 text-[#00ff9d] text-xs hover:bg-[#00ff9d]/25 transition-colors cursor-pointer"
          >
            Run
          </button>
        </form>
      </div>
    </section>
  );
}
