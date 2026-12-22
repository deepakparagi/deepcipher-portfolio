"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import {
  ARCHITECTURE_STAGES,
  PROFILE_INFO,
  VERIFIED_PROJECTS,
  VERIFIED_SKILLS,
} from "@/data/portfolioData";
import { GitHubState } from "@/hooks/useGitHubData";

interface Entry {
  id: number;
  command?: string;
  lines: string[];
  tone?: "normal" | "accent" | "error";
}

const COMMANDS = [
  "help",
  "whoami",
  "about",
  "projects",
  "skills",
  "architecture",
  "github",
  "contact",
  "clear",
];

export default function InteractiveTerminal({ gh }: { gh: GitHubState }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: 0,
      lines: [
        "DEEPCIPHER LAB SHELL — Connected to api.github.com/users/deepakparagi",
        "Run 'help' or click a command below.",
      ],
      tone: "accent",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const pushEntry = (
    command: string | undefined,
    lines: string[],
    tone: Entry["tone"] = "normal"
  ) => {
    setEntries((prev) => [...prev, { id: nextId.current++, command, lines, tone }]);
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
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
        "help          List available commands",
        "whoami        Operator identity",
        "about         Engineering focus & background",
        "projects      Verified AI/ML & full-stack repositories",
        "skills        Verified technologies (Core vs Applied)",
        "architecture  6-stage AI pipeline breakdown",
        "github        Live GitHub REST telemetry",
        "contact       Direct email & social channels",
        "clear         Clear terminal output",
      ]);
      return;
    }

    if (cmd === "whoami") {
      pushEntry(
        raw,
        [
          `${PROFILE_INFO.name} (@${PROFILE_INFO.username})`,
          `${PROFILE_INFO.role}`,
          `${PROFILE_INFO.company} — ${PROFILE_INFO.location}`,
        ],
        "accent"
      );
      return;
    }

    if (cmd === "about") {
      pushEntry(raw, [
        "AI & Full-Stack Systems Engineer building practical LLM applications, RAG pipelines,",
        "and Python/TypeScript backends.",
        `Education: ${PROFILE_INFO.education.join(" · ")}`,
      ]);
      return;
    }

    if (cmd === "projects") {
      pushEntry(
        raw,
        VERIFIED_PROJECTS.map(
          (p) =>
            `${p.index}  ${p.title} [${p.status}] — ${p.repoName}${
              p.liveUrl ? ` (${p.liveUrl})` : ""
            }`
        )
      );
      return;
    }

    if (cmd === "skills") {
      const core = VERIFIED_SKILLS.filter((s) => s.tier === "Core Skill").map((s) => s.name);
      const applied = VERIFIED_SKILLS.filter((s) => s.tier === "Used in Implementation").map(
        (s) => s.name
      );
      pushEntry(raw, [
        `Core Skills:            ${core.join(", ")}`,
        `Used in Implementation: ${applied.join(", ")}`,
      ]);
      return;
    }

    if (cmd === "architecture") {
      pushEntry(
        raw,
        ARCHITECTURE_STAGES.map(
          (s) => `${s.step}  ${s.title.padEnd(28, " ")} -> ${s.protocols.join(" · ")}`
        ),
        "accent"
      );
      return;
    }

    if (cmd === "github") {
      const recent = gh.repos
        .slice(0, 4)
        .map((r) => `  • ${r.name} [${r.language || "Docs"}] (${r.pushed_at.slice(0, 10)})`);
      pushEntry(
        raw,
        [
          `@${gh.user.login} | ${gh.isLive ? "LIVE REST API" : "Cached snapshot"}`,
          `Public Repos: ${gh.user.public_repos} | Stars: ${gh.totalStars} | Followers: ${gh.user.followers}`,
          ...recent,
        ],
        "accent"
      );
      return;
    }

    if (cmd === "contact") {
      pushEntry(raw, [
        `Email:     ${PROFILE_INFO.email}`,
        `GitHub:    ${PROFILE_INFO.githubUrl}`,
        `LinkedIn:  ${PROFILE_INFO.linkedinUrl}`,
        `Portfolio: ${PROFILE_INFO.portfolioUrl}`,
      ]);
      return;
    }

    pushEntry(raw, [`command not found: ${cmd}. Run 'help' for supported commands.`], "error");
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
    <section
      id="terminal"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            07 // Command Interface
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            Lab Terminal
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="px-2.5 py-1 border border-white/10 font-mono text-[11px] text-slate-400 hover:text-cyan-200 hover:border-cyan-400/50 transition-colors cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-white/[0.1] bg-[#06080d]">
        <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>deepak@deepcipher-lab:~</span>
          <span>TAB autocomplete · ↑↓ history</span>
        </div>

        <div
          ref={scrollRef}
          className="p-5 h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-4"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-slate-200 flex items-center gap-2">
                  <span className="text-cyan-400">$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div
                className={
                  entry.tone === "error"
                    ? "text-rose-400 whitespace-pre-wrap"
                    : entry.tone === "accent"
                    ? "text-cyan-200 whitespace-pre-wrap"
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
          className="px-5 py-3.5 border-t border-white/[0.08] flex items-center gap-3 font-mono text-sm bg-[#090c14]"
        >
          <span className="text-cyan-400">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter command (help, architecture, github, projects)..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-white placeholder-slate-600 focus:outline-none"
          />
        </form>
      </div>
    </section>
  );
}
