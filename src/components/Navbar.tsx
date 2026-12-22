"use client";

import { useState } from "react";
import { Menu, X, Terminal, Cpu } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";

const NAV_ITEMS = [
  { label: "Overview", href: "#hero" },
  { label: "Terminal", href: "#terminal" },
  { label: "Telemetry", href: "#github" },
  { label: "Project Lab", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ isLive }: { isLive: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-800/70 bg-[#05070b]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#0b1322] border border-[#00ff9d]/40 flex items-center justify-center group-hover:border-[#00ff9d] transition-colors">
            <Cpu className="w-4 h-4 text-[#00ff9d]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
              DEEPCIPHER<span className="text-[#00ff9d]">.LAB</span>
            </span>
            <span className="font-mono text-[10px] text-slate-400 leading-none">
              @{PROFILE_INFO.username}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-[#00ff9d] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300">
            <span
              className={`w-2 h-2 rounded-full ${
                isLive ? "bg-[#00ff9d] animate-pulse" : "bg-sky-400"
              }`}
            />
            {isLive ? "GH API LIVE" : "VERIFIED SNAPSHOT"}
          </span>
          <a
            href="#terminal"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00ff9d]/10 border border-[#00ff9d]/40 text-xs font-mono text-[#00ff9d] hover:bg-[#00ff9d]/20 transition-colors"
          >
            <Terminal className="w-3.5 h-3.5" />
            CLI
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg border border-slate-800 text-slate-300 hover:text-[#00ff9d]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800 bg-[#070a11] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 px-3 rounded-lg text-sm font-mono text-slate-300 hover:bg-slate-900 hover:text-[#00ff9d]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
