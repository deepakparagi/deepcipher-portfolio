"use client";

import { RefreshCw, Star, GitBranch, Users, ExternalLink, Activity, AlertTriangle } from "lucide-react";
import { GitHubState } from "@/hooks/useGitHubData";

export default function GitHubDashboard({ gh }: { gh: GitHubState }) {
  const maxMonth = Math.max(...gh.monthlyActivity.map((m) => m.count), 1);

  return (
    <section id="github" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            02 // Real-Time Telemetry
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Live GitHub Dashboard
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Fetched directly from the public GitHub REST API with local caching and rate-limit fallback.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {gh.lastUpdated && (
            <span className="font-mono text-xs text-slate-400">
              Synced: {gh.lastUpdated}
            </span>
          )}
          <button
            type="button"
            onClick={gh.refresh}
            disabled={gh.loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-mono text-slate-200 hover:border-[#00ff9d]/50 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#00ff9d] ${gh.loading ? "animate-spin" : ""}`} />
            {gh.loading ? "Syncing..." : "Refresh API"}
          </button>
        </div>
      </div>

      {gh.error && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{gh.error}</span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>PUBLIC REPOS</span>
            <GitBranch className="w-4 h-4 text-[#00ff9d]" />
          </div>
          <div className="text-3xl font-bold text-white mt-2">{gh.user.public_repos}</div>
          <div className="text-xs text-slate-400 mt-1">Non-fork public builds</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>TOTAL STARS</span>
            <Star className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-bold text-white mt-2">{gh.totalStars}</div>
          <div className="text-xs text-slate-400 mt-1">Across active repos</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>FOLLOWERS / FOLLOWING</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-white mt-2">
            {gh.user.followers} <span className="text-slate-500 text-lg">/ {gh.user.following}</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">@{gh.user.login}</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>SYNC SOURCE</span>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-xl font-bold text-[#00ff9d] mt-3 font-mono">
            {gh.isLive ? "GITHUB REST LIVE" : "VERIFIED FALLBACK"}
          </div>
          <div className="text-xs text-slate-400 mt-1">Client cached (10m TTL)</div>
        </div>
      </div>

      {/* Language distribution + Monthly push timeline */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-sm font-semibold text-white">
              Language Distribution
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              {gh.isLive ? "By active repo count" : "By verified byte volume"}
            </span>
          </div>
          <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-900 mb-5">
            {gh.languageCounts.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.pct.toFixed(1)}%`}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {gh.languageCounts.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800/80"
              >
                <span className="flex items-center gap-2 text-xs text-slate-200">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  {lang.name}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {lang.pct.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-sm font-semibold text-white">
              Repository Push Activity
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              Active repositories by month
            </span>
          </div>
          <div className="h-44 flex items-end gap-3 pt-4">
            {gh.monthlyActivity.map((item) => {
              const heightPct = Math.max(12, Math.round((item.count / maxMonth) * 100));
              return (
                <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
                  <span className="font-mono text-[11px] text-[#00ff9d]">{item.count}</span>
                  <div className="w-full bg-slate-900/90 rounded-t-lg h-28 flex items-end overflow-hidden border border-slate-800/70">
                    <div
                      className="w-full bg-gradient-to-t from-[#00ff9d]/70 to-sky-400/80 rounded-t-md transition-all duration-500"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{item.label.slice(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recently updated repositories */}
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="font-mono text-sm font-semibold text-white mb-4">
          Recently Updated Public Repositories
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gh.repos.slice(0, 6).map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-[#00ff9d]/50 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-white truncate">
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                  {repo.description || "Verified repository under github.com/deepakparagi."}
                </p>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                <span className="text-sky-300">{repo.language || "Docs"}</span>
                <span>Updated {repo.pushed_at.slice(0, 10)}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
