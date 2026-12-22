"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";

const LINKS = [
  { label: "Identity", href: "#identity" },
  { label: "Lab 3D", href: "#lab" },
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Constellation", href: "#constellation" },
  { label: "Terminal", href: "#terminal" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ isLive }: { isLive: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#040508]/75 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#intro" className="flex items-center gap-3 group">
          <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform" />
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-slate-200">
            DeepCipher <span className="text-slate-500">//</span>{" "}
            <span className="text-cyan-300">{PROFILE_INFO.name}</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] tracking-[0.16em] uppercase text-slate-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <span className="font-mono text-[11px] text-slate-400 flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLive ? "bg-cyan-400 animate-pulse" : "bg-indigo-400"
              }`}
            />
            {isLive ? "GH LIVE" : "SYNCED"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-slate-300 hover:text-white"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/[0.06] bg-[#06080e] px-6 py-4 space-y-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-mono text-xs uppercase tracking-widest text-slate-300 hover:text-cyan-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
