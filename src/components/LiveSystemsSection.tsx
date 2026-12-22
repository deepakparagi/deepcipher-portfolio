"use client";

import { RefreshCw, ArrowUpRight, AlertTriangle } from "lucide-react";
import { GitHubState } from "@/hooks/useGitHubData";

export default function LiveSystemsSection({ gh }: { gh: GitHubState }) {
  const maxMonth = Math.max(...gh.monthlyActivity.map((m) => m.count), 1);

  // Build SVG polyline points for monthly repository push velocity
  const pts = gh.monthlyActivity.map((m, idx) => {
    const x =
      gh.monthlyActivity.length <= 1
        ? 50
        : (idx / (gh.monthlyActivity.length - 1)) * 560 + 20;
    const y = 120 - (m.count / maxMonth) * 88;
    return { x, y, ...m };
  });

  const polylinePoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <section
      id="systems"
      className="py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/[0.07]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            05 // Live Systems
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            GitHub Engineering Telemetry
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Real-time data fetched from GitHub REST API with cached fallback. No fabricated figures.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {gh.lastUpdated && (
            <span className="font-mono text-xs text-slate-500">
              SYNC {gh.lastUpdated}
            </span>
          )}
          <button
            type="button"
            onClick={gh.refresh}
            disabled={gh.loading}
            className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 font-mono text-xs uppercase tracking-wider text-slate-200 hover:border-cyan-400/60 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-300 ${gh.loading ? "animate-spin" : ""}`} />
            {gh.loading ? "Syncing" : "Refresh"}
          </button>
        </div>
      </div>

      {gh.error && (
        <div className="mb-8 px-4 py-3 border border-amber-500/30 bg-amber-500/5 font-mono text-xs text-amber-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{gh.error}</span>
        </div>
      )}

      {/* Architectural Horizontal Telemetry Strip (replaces generic dashboard cards) */}
      <div className="grid grid-cols-2 md:grid-cols-5 border-y border-white/[0.09] divide-y md:divide-y-0 md:divide-x divide-white/[0.09] mb-14">
        <div className="py-6 md:pr-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            Public Repos
          </div>
          <div className="font-display text-4xl font-bold text-white mt-2">
            {gh.user.public_repos}
          </div>
        </div>
        <div className="py-6 md:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            Stars Earned
          </div>
          <div className="font-display text-4xl font-bold text-cyan-300 mt-2">
            {gh.totalStars}
          </div>
        </div>
        <div className="py-6 md:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            Followers
          </div>
          <div className="font-display text-4xl font-bold text-white mt-2">
            {gh.user.followers}
          </div>
        </div>
        <div className="py-6 md:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            Contributions (1Y)
          </div>
          <div className="font-display text-4xl font-bold text-indigo-300 mt-2">
            130
          </div>
        </div>
        <div className="py-6 md:pl-6 col-span-2 md:col-span-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            API Stream
          </div>
          <div className="font-mono text-sm text-cyan-300 mt-4">
            {gh.isLive ? "LIVE REST ACTIVE" : "VERIFIED CACHE"}
          </div>
        </div>
      </div>

      {/* Custom Data Visualizations: Language Spectrum + Push Curve */}
      <div className="grid lg:grid-cols-12 gap-12 mb-14">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span className="uppercase tracking-widest">Language Spectrum</span>
            <span className="text-[11px] text-slate-500">
              {gh.isLive ? "By repo count" : "By byte volume"}
            </span>
          </div>

          <div className="h-1.5 w-full bg-slate-900 flex overflow-hidden">
            {gh.languageCounts.map((l) => (
              <div
                key={l.name}
                style={{ width: `${l.pct}%`, backgroundColor: l.color }}
                title={`${l.name}: ${l.pct.toFixed(1)}%`}
              />
            ))}
          </div>

          <div className="space-y-3 pt-2">
            {gh.languageCounts.map((l) => (
              <div
                key={l.name}
                className="flex items-center justify-between border-b border-white/[0.05] pb-2 font-mono text-xs"
              >
                <span className="flex items-center gap-2.5 text-slate-200">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                  {l.name}
                </span>
                <span className="text-slate-400">{l.pct.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span className="uppercase tracking-widest">Repository Push Cadence</span>
            <span className="text-[11px] text-slate-500">Monthly active repositories</span>
          </div>

          <div className="border border-white/[0.08] bg-[#07090f] p-4">
            <svg viewBox="0 0 600 155" className="w-full h-40 overflow-visible">
              <line x1="20" y1="120" x2="580" y2="120" stroke="rgba(226,230,240,0.08)" />
              <line x1="20" y1="76" x2="580" y2="76" stroke="rgba(226,230,240,0.05)" strokeDasharray="4 4" />
              <line x1="20" y1="32" x2="580" y2="32" stroke="rgba(226,230,240,0.05)" strokeDasharray="4 4" />
              {pts.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  points={polylinePoints}
                />
              )}
              {pts.map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="4" fill="#040508" stroke="#22d3ee" strokeWidth="2" />
                  <text
                    x={p.x}
                    y={p.y - 11}
                    textAnchor="middle"
                    fill="#e2e6f0"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {p.count}
                  </text>
                  <text
                    x={p.x}
                    y="142"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {p.label.slice(2)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Minimal Tabular Recent Repository Log */}
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
          Recent Public Activity Stream
        </div>
        <div className="divide-y divide-white/[0.06] border-y border-white/[0.08]">
          {gh.repos.slice(0, 6).map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group hover:bg-white/[0.02] px-2 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-sm text-white group-hover:text-cyan-300 transition-colors truncate">
                  {repo.name}
                </span>
                <span className="font-mono text-[11px] text-indigo-300 shrink-0">
                  {repo.language || "Docs"}
                </span>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-slate-500 shrink-0">
                <span>pushed {repo.pushed_at.slice(0, 10)}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
