export interface GitHubUser {
  login: string;
  name: string;
  bio: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
  fork: boolean;
}

// Verified baseline snapshot captured from GitHub REST + GraphQL API for @deepakparagi.
// Used immediately on first paint and as a fallback if an unauthenticated client hits API rate limits.
export const FALLBACK_USER: GitHubUser = {
  login: "deepakparagi",
  name: "Deepak Paragi",
  bio: "DeepCipherAI",
  company: "DeepCipherAI",
  blog: "https://deepakparagi.github.io/deepcipher-portfolio/",
  location: "Bengaluru, India",
  public_repos: 20,
  followers: 0,
  following: 1,
  avatar_url: "https://avatars.githubusercontent.com/u/115984395?v=4",
  html_url: "https://github.com/deepakparagi",
};

export const FALLBACK_LANGUAGE_BYTES: Array<{ name: string; bytes: number; color: string }> = [
  { name: "TypeScript", bytes: 2292698, color: "#3178c6" },
  { name: "Python", bytes: 641122, color: "#3572A5" },
  { name: "JavaScript", bytes: 478490, color: "#f1e05a" },
  { name: "CSS", bytes: 382627, color: "#663399" },
  { name: "Java", bytes: 340068, color: "#b07219" },
  { name: "HTML", bytes: 196686, color: "#e34c26" },
];

export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "atelier-nor",
    description: "Architecture studio web platform built with Next.js and TypeScript.",
    html_url: "https://github.com/deepakparagi/atelier-nor",
    homepage: "https://arch-studios-deepcipher.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-10-23T14:01:16Z",
    created_at: "2026-10-23T13:11:37Z",
    fork: false,
  },
  {
    id: 2,
    name: "deepcipher.studio",
    description:
      "A modern digital studio specializing in web development, AI systems, motion design, and brand identity for ambitious businesses.",
    html_url: "https://github.com/deepakparagi/deepcipher.studio",
    homepage: "https://deepcipher-studio.vercel.app",
    language: "TypeScript",
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: "2026-10-23T08:37:59Z",
    created_at: "2026-06-21T10:43:07Z",
    fork: false,
  },
  {
    id: 3,
    name: "Student-portal",
    description:
      "Smart Study Portal — Next.js 16 + Spring Boot 3.4 + FastAPI Python RAG/ML platform with ChromaDB and Ollama.",
    html_url: "https://github.com/deepakparagi/Student-portal",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-10-22T12:16:32Z",
    created_at: "2026-10-22T08:56:00Z",
    fork: false,
  },
  {
    id: 4,
    name: "brown-sugar-dc",
    description: "Interactive React + Three.js studio experience deployed on Vercel.",
    html_url: "https://github.com/deepakparagi/brown-sugar-dc",
    homepage: "https://brown-sugar-dc.vercel.app",
    language: "TypeScript",
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: "2026-10-09T07:39:49Z",
    created_at: "2026-10-05T07:43:10Z",
    fork: false,
  },
  {
    id: 5,
    name: "cinepulse-ai-sentiment-analysis",
    description:
      "Production-grade AI movie review sentiment analysis platform with React frontend, Flask backend, and Scikit-Learn NLP pipeline.",
    html_url: "https://github.com/deepakparagi/cinepulse-ai-sentiment-analysis",
    homepage: "https://cinepulse-ai-sentiment-analysis.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-09-04T05:39:41Z",
    created_at: "2026-04-23T17:58:18Z",
    fork: false,
  },
  {
    id: 6,
    name: "ai-fitness-coach",
    description: "Next.js 14 LLM fitness & nutrition planner using OpenRouter and Web Speech API.",
    html_url: "https://github.com/deepakparagi/ai-fitness-coach",
    homepage: "https://ai-fitness-coach-cyan.vercel.app",
    language: "TypeScript",
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: "2026-09-04T05:37:07Z",
    created_at: "2025-12-09T12:43:24Z",
    fork: false,
  },
  {
    id: 7,
    name: "outreach-platform",
    description: "Multi-tenant FastAPI + PostgreSQL + Next.js 15 AI email outreach automation platform.",
    html_url: "https://github.com/deepakparagi/outreach-platform",
    homepage: null,
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-09-04T04:59:22Z",
    created_at: "2026-08-26T09:46:52Z",
    fork: false,
  },
  {
    id: 8,
    name: "Khans_Fitness",
    description: "Production fitness web platform with Claude API workout & diet recommendations.",
    html_url: "https://github.com/deepakparagi/Khans_Fitness",
    homepage: "https://khans-fitness.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-09-04T05:17:12Z",
    created_at: "2026-06-14T09:43:30Z",
    fork: false,
  },
];
