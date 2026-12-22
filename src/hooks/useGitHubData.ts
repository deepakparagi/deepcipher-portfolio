"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FALLBACK_LANGUAGE_BYTES,
  FALLBACK_REPOS,
  FALLBACK_USER,
  GitHubRepo,
  GitHubUser,
} from "@/data/githubSnapshot";

const CACHE_KEY = "deepcipher_gh_cache_v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedPayload {
  fetchedAt: number;
  user: GitHubUser;
  repos: GitHubRepo[];
}

export interface GitHubState {
  user: GitHubUser;
  repos: GitHubRepo[];
  loading: boolean;
  isLive: boolean;
  error: string | null;
  lastUpdated: string | null;
  totalStars: number;
  languageCounts: Array<{ name: string; count: number; pct: number; color: string }>;
  monthlyActivity: Array<{ label: string; count: number }>;
  refresh: () => void;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  CSS: "#663399",
  HTML: "#e34c26",
};

export function useGitHubData(): GitHubState {
  const [user, setUser] = useState<GitHubUser>(FALLBACK_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchLive = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);

    if (!force && typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed: CachedPayload = JSON.parse(raw);
          if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
            setUser(parsed.user);
            setRepos(parsed.repos);
            setIsLive(true);
            setLastUpdated(new Date(parsed.fetchedAt).toLocaleTimeString());
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore corrupt cache
      }
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/deepakparagi", {
          headers: { Accept: "application/vnd.github+json" },
        }),
        fetch("https://api.github.com/users/deepakparagi/repos?per_page=100&sort=pushed", {
          headers: { Accept: "application/vnd.github+json" },
        }),
      ]);

      if (userRes.status === 403 || reposRes.status === 403) {
        throw new Error("GitHub API rate limit reached — showing verified cached telemetry.");
      }
      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API unavailable (${userRes.status}/${reposRes.status}).`);
      }

      const liveUser: GitHubUser = await userRes.json();
      const liveRepos: GitHubRepo[] = await reposRes.json();
      const nonFork = liveRepos.filter((r) => !r.fork);

      setUser(liveUser);
      setRepos(nonFork);
      setIsLive(true);
      const now = Date.now();
      setLastUpdated(new Date(now).toLocaleTimeString());

      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ fetchedAt: now, user: liveUser, repos: nonFork })
          );
        } catch {
          // Storage quota exceeded or private mode
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not refresh live GitHub data.");
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLive(false);
  }, [fetchLive]);

  const totalStars = useMemo(
    () => repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0),
    [repos]
  );

  const languageCounts = useMemo(() => {
    if (!isLive || repos.length === 0) {
      const total = FALLBACK_LANGUAGE_BYTES.reduce((s, l) => s + l.bytes, 0) || 1;
      return FALLBACK_LANGUAGE_BYTES.map((l) => ({
        name: l.name,
        count: l.bytes,
        pct: (l.bytes / total) * 100,
        color: l.color,
      }));
    }
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
    }
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0) || 1;
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: (count / total) * 100,
        color: LANG_COLORS[name] || "#94a3b8",
      }));
  }, [isLive, repos]);

  const monthlyActivity = useMemo(() => {
    const buckets = new Map<string, number>();
    for (const repo of repos) {
      const dt = repo.pushed_at?.slice(0, 7);
      if (!dt) continue;
      buckets.set(dt, (buckets.get(dt) || 0) + 1);
    }
    return Array.from(buckets.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-8)
      .map(([label, count]) => ({ label, count }));
  }, [repos]);

  return {
    user,
    repos,
    loading,
    isLive,
    error,
    lastUpdated,
    totalStars,
    languageCounts,
    monthlyActivity,
    refresh: () => void fetchLive(true),
  };
}
