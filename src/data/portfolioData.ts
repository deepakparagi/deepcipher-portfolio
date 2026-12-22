export type ProjectCategory = "AI / ML" | "GenAI / LLM" | "Full Stack" | "Studio & Web";

export interface PortfolioProject {
  id: string;
  repoName: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  status: "Production / Live" | "Verified Build" | "Architecture Concept";
  period: string;
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  accent: "emerald" | "blue" | "purple";
  purpose: string;
  implementation: string;
  protocols: string[];
  usedIn: string[];
  samplePayload: string;
}

export interface SkillItem {
  name: string;
  category: "Languages" | "AI / GenAI / ML" | "Backend & Databases" | "Frontend & Motion" | "Developer Tools";
  tier: "Core Engineering" | "Applied in Projects";
  description: string;
  project: string;
  application: string;
}

export const PROFILE_INFO = {
  username: "deepakparagi",
  name: "Deepak Paragi",
  role: "AI Engineer · GenAI & LLM Systems · Full-Stack Developer",
  headline: "Building Intelligent Systems. Engineering the Future with AI.",
  company: "DeepCipherAI / DeepCipher Studio",
  location: "Bengaluru, India",
  email: "deepakparagi03@gmail.com",
  githubUrl: "https://github.com/deepakparagi",
  linkedinUrl: "https://www.linkedin.com/in/deepak-paragi-501140261/",
  twitterUrl: "https://x.com/Deepak_Paragi",
  portfolioUrl: "https://deepakparagi.github.io/deepcipher-portfolio/",
  education: [
    "NMIT, Bengaluru",
    "Government Polytechnic, Gadag",
    "GTTC, Hubli",
  ],
};

export const VERIFIED_PROJECTS: PortfolioProject[] = [
  {
    id: "student-portal",
    repoName: "Student-portal",
    title: "Smart Study Portal",
    tagline: "Multi-tier AI educational platform with local RAG, document ingestion, and factual quiz grounding.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "AI / ML", "Full Stack"],
    problem:
      "Students studying from dense PDFs, slides, and Word notes need grounded question-answering, automated study plans, and quizzes without hallucinated facts.",
    architecture:
      "Four-tier decoupled architecture: Next.js 16 + React 19 + Three.js web frontend communicating with a Spring Boot 3.4 (Java 21) + MySQL core API and a FastAPI Python ML/RAG service running PyMuPDF, sentence-transformers, ChromaDB, and Ollama.",
    highlights: [
      "Document ingestion pipeline for PDF, DOCX, PPTX, and spreadsheets (PyMuPDF, python-docx, openpyxl, python-pptx)",
      "Persistent local ChromaDB vector store with sentence-transformers embeddings and metadata filtering",
      "Local LLM orchestration via Ollama with custom RAG evaluation harnesses (eval_harness.py & test_rag_doc.py)",
      "Dedicated Student, Parent, and Admin role-based portals secured with JWT and Spring Security",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Sentence-Transformers", "Ollama", "PyMuPDF", "Next.js 16", "Spring Boot 3", "MySQL", "Docker"],
    githubUrl: "https://github.com/deepakparagi/Student-portal",
    status: "Verified Build",
    period: "2026",
  },
  {
    id: "outreach-platform",
    repoName: "outreach-platform",
    title: "Outreach Platform",
    tagline: "Multi-tenant AI email campaign engine with spreadsheet ingestion, LLM drafting, and idempotent dispatch.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Full Stack"],
    problem:
      "Manual cold outreach and NGO/job campaigns don't scale cleanly when every recipient requires context-aware personalization, attachment handling, and safe rate-controlled delivery.",
    architecture:
      "Async FastAPI + SQLAlchemy + Alembic + PostgreSQL backend with PyJWT authentication, Fernet credential encryption, OpenAI-compatible LLM drafting, and a Next.js 15 + React 19 real-time dispatch board.",
    highlights: [
      "Pandas & OpenPyXL spreadsheet ingestion with flexible column mapping and live row previews",
      "Dry-run-first safety, crash-safe idempotency, and randomized human-paced email dispatch",
      "Encrypted provider credential storage (cryptography/Fernet) and SlowAPI rate limiting",
      "Docker Compose deployment configuration and pytest-asyncio backend test suite",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "OpenAI SDK", "Pandas", "Next.js 15", "TypeScript", "Docker"],
    githubUrl: "https://github.com/deepakparagi/outreach-platform",
    status: "Verified Build",
    period: "2026",
  },
  {
    id: "cinepulse-ai",
    repoName: "cinepulse-ai-sentiment-analysis",
    title: "CinePulse AI",
    tagline: "Explainable movie review sentiment analysis engine with TF-IDF + Logistic Regression and real-time analytics.",
    category: "AI / ML",
    categories: ["AI / ML", "Full Stack"],
    problem:
      "Review teams and analysts need fast, interpretable sentiment classification across user reviews rather than opaque black-box scores.",
    architecture:
      "Flask 3 + Gunicorn REST API serving a serialized Scikit-Learn TF-IDF + Logistic Regression NLP pipeline (with NLTK preprocessing and joblib persistence) paired with a React 19 + TypeScript + Recharts dashboard.",
    highlights: [
      "Explainable NLP classification pipeline using TF-IDF vectorization and Logistic Regression",
      "NLTK tokenization/preprocessing with Pandas data workflows and joblib model serialization",
      "Interactive React 19 analytics UI with Recharts visualizations and Framer Motion transitions",
      "Live production frontend deployed on Vercel",
    ],
    stack: ["Python", "Flask", "Scikit-Learn", "NLTK", "Pandas", "React 19", "TypeScript", "Recharts", "Tailwind CSS"],
    githubUrl: "https://github.com/deepakparagi/cinepulse-ai-sentiment-analysis",
    liveUrl: "https://cinepulse-ai-sentiment-analysis.vercel.app",
    status: "Production / Live",
    period: "2026",
  },
  {
    id: "ai-fitness-coach",
    repoName: "ai-fitness-coach",
    title: "AI Fitness Coach",
    tagline: "Next.js LLM assistant generating personalized 7-day workout & nutrition plans with voice playback and PDF export.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Full Stack"],
    problem:
      "Generic fitness templates fail to adapt to individual body metrics, equipment availability, and dietary constraints.",
    architecture:
      "Next.js 14 + TypeScript full-stack application invoking OpenAI-compatible LLMs via OpenRouter to synthesize structured 7-day plans, paired with Web Speech voice output and jsPDF export.",
    highlights: [
      "Structured LLM prompt engineering via OpenAI SDK / OpenRouter for 7-day routines and meal plans",
      "Browser Web Speech API integration for spoken coaching playback",
      "Client-side PDF generation with jsPDF and Framer Motion UI transitions",
      "Deployed live on Vercel",
    ],
    stack: ["Next.js 14", "TypeScript", "React", "OpenAI SDK", "OpenRouter", "Framer Motion", "jsPDF", "Tailwind CSS"],
    githubUrl: "https://github.com/deepakparagi/ai-fitness-coach",
    liveUrl: "https://ai-fitness-coach-cyan.vercel.app",
    status: "Production / Live",
    period: "2026",
  },
  {
    id: "khans-fitness",
    repoName: "Khans_Fitness",
    title: "Khan's Fitness AI Platform",
    tagline: "Production fitness & AI workout/diet web platform integrated with Claude API and interactive 3D scenes.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Studio & Web", "Full Stack"],
    problem:
      "Turn a static gym brochure site into an interactive product offering tailored BMI insights, workout routines, and diet recommendations.",
    architecture:
      "Next.js + TypeScript web application integrating Claude API for personalized fitness recommendations alongside Three.js / React Three Fiber visuals, GSAP, Radix UI, and Zustand state management.",
    highlights: [
      "Claude API integration for personalized workout & nutrition guidance",
      "Interactive 3D elements via Three.js & React Three Fiber plus GSAP scroll choreography",
      "Accessible Radix UI dialogs/tabs, Zustand state, and jsPDF export",
    ],
    stack: ["Next.js", "TypeScript", "Claude API", "Three.js", "GSAP", "Framer Motion", "Zustand", "Tailwind CSS"],
    githubUrl: "https://github.com/deepakparagi/Khans_Fitness",
    liveUrl: "https://khans-fitness.vercel.app",
    status: "Production / Live",
    period: "2026",
  },
  {
    id: "deepcipher-studio",
    repoName: "deepcipher.studio",
    title: "DeepCipher Studio",
    tagline: "Digital studio & AI systems showcase engineered with Next.js, Three.js WebGL, GSAP, and Framer Motion.",
    category: "Studio & Web",
    categories: ["Studio & Web", "Full Stack"],
    problem:
      "Establish a high-craft agency identity showcasing interactive WebGL design, AI engineering, and production web architecture.",
    architecture:
      "Next.js + TypeScript application utilizing React Three Fiber, Three.js post-processing, ShaderGradient, GSAP, Lenis smooth scroll, and Nodemailer contact pipelines.",
    highlights: [
      "Custom WebGL scenes and shaders with React Three Fiber & Drei",
      "GSAP + Framer Motion choreography with Lenis smooth scrolling",
      "Automated Playwright & Sharp tooling for visual validation and optimization",
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP", "Framer Motion", "Tailwind CSS", "Playwright"],
    githubUrl: "https://github.com/deepakparagi/deepcipher.studio",
    liveUrl: "https://deepcipher-studio.vercel.app",
    status: "Production / Live",
    period: "2026",
  },
  {
    id: "gadag-info",
    repoName: "gadag_info",
    title: "Gadag Info Community Platform",
    tagline: "Bilingual Kannada-English digital platform built with Next.js, TypeScript, GSAP, and structured local updates.",
    category: "Full Stack",
    categories: ["Full Stack", "Studio & Web"],
    problem:
      "Organize local civic updates, events, and community information for a regional audience in an accessible bilingual interface.",
    architecture:
      "Migrated from a legacy Express/EJS application into a modern Next.js + TypeScript frontend with Tailwind CSS, GSAP, and Lenis.",
    highlights: [
      "Bilingual community content delivery with clean structured navigation",
      "Incremental migration from legacy Express/EJS into modular Next.js TypeScript components",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Express"],
    githubUrl: "https://github.com/deepakparagi/gadag_info",
    status: "Verified Build",
    period: "2026",
  },
  {
    id: "brown-sugar-dc",
    repoName: "brown-sugar-dc",
    title: "Brown Sugar Studio Experience",
    tagline: "Interactive React + Vite + Three.js brand experience deployed on Vercel.",
    category: "Studio & Web",
    categories: ["Studio & Web"],
    problem:
      "Deliver a responsive, interactive brand showcase with smooth motion and 3D product presentation.",
    architecture:
      "Vite + React + TypeScript application using React Three Fiber, Framer Motion, Swiper, and Tailwind CSS.",
    highlights: [
      "3D interactive canvas components powered by Three.js",
      "Lightweight Vite production bundle deployed on Vercel",
    ],
    stack: ["React", "TypeScript", "Vite", "Three.js", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/deepakparagi/brown-sugar-dc",
    liveUrl: "https://brown-sugar-dc.vercel.app",
    status: "Production / Live",
    period: "2026",
  },
];

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: "input",
    step: "01",
    title: "User Input & Telemetry",
    shortLabel: "User Input",
    accent: "blue",
    purpose:
      "Captures user prompts, uploaded documents (PDF/DOCX/XLSX), or structured datasets with strict client-side schema validation before anything hits backend compute.",
    implementation:
      "Implemented across Next.js 15/16 + React Hook Form + Zod clients, supporting file uploads (Student-portal, outreach-platform) and real-time text inputs (CinePulse AI).",
    protocols: ["REST JSON", "Multipart Upload", "Zod Validation"],
    usedIn: ["Student-portal", "outreach-platform", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `{
  "query": "Summarize Module 3 RAG architecture",
  "material_ids": [14, 15],
  "top_k": 5,
  "mode": "grounded"
}`,
  },
  {
    id: "api",
    step: "02",
    title: "API & Auth Gateway",
    shortLabel: "API Layer",
    accent: "emerald",
    purpose:
      "Enforces JWT authentication, rate limiting, Pydantic validation, and multi-tenant isolation before dispatching work to ML or LLM runners.",
    implementation:
      "Built with Python FastAPI + Pydantic v2 + SlowAPI (outreach-platform, Student-portal ML service), Flask 3 (CinePulse AI), and Spring Boot 3.4 + Spring Security (Student-portal core).",
    protocols: ["FastAPI", "Pydantic v2", "JWT + SlowAPI"],
    usedIn: ["outreach-platform", "Student-portal", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `POST /api/v1/rag/query
Authorization: Bearer <jwt_token>
X-RateLimit-Remaining: 58/min -> VALIDATED`,
  },
  {
    id: "retrieval",
    step: "03",
    title: "Retrieval & Preprocessing",
    shortLabel: "Retrieval / NLP",
    accent: "purple",
    purpose:
      "Parses raw documents into clean semantic chunks, computes dense vector embeddings or TF-IDF features, and retrieves top-k context with metadata filters.",
    implementation:
      "PyMuPDF & python-docx extract text; sentence-transformers encodes chunks stored in persistent ChromaDB (Student-portal). NLTK + TF-IDF vectorizes text for classification (CinePulse AI).",
    protocols: ["ChromaDB", "Embeddings", "TF-IDF / NLTK"],
    usedIn: ["Student-portal", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `chunks_retrieved: 5 (cosine_sim >= 0.78)
source: "module3_notes.pdf#page=12"
context_tokens: 1,140`,
  },
  {
    id: "model",
    step: "04",
    title: "AI Model Inference",
    shortLabel: "AI Model",
    accent: "emerald",
    purpose:
      "Executes local LLM inference, cloud LLM generation, or deterministic ML classifiers with strict prompt templates and timeout guards.",
    implementation:
      "Local LLM serving via Ollama (Student-portal), cloud LLM orchestration via OpenAI SDK / OpenRouter / Claude API (outreach-platform, ai-fitness-coach, Khans_Fitness), and Scikit-Learn Logistic Regression (CinePulse AI).",
    protocols: ["Ollama", "OpenAI / Claude API", "Scikit-Learn"],
    usedIn: ["Student-portal", "outreach-platform", "cinepulse-ai-sentiment-analysis", "ai-fitness-coach"],
    samplePayload: `model: "ollama/llama3" | "gpt-4o" | "tfidf-logreg"
latency_ms: 342
guardrail: "factual_entity_grounding=PASS"`,
  },
  {
    id: "response",
    step: "05",
    title: "Grounded Response & Persistence",
    shortLabel: "Response",
    accent: "blue",
    purpose:
      "Streams or returns validated JSON/Markdown outputs with source citations, persists state in relational DBs, and renders interactive dashboards.",
    implementation:
      "Persists telemetry and campaigns in PostgreSQL (SQLAlchemy/Alembic) or MySQL (Flyway/JPA), evaluates quality via eval_harness.py, and streams results to React / Recharts UIs.",
    protocols: ["Streaming SSE", "PostgreSQL / MySQL", "Eval Harness"],
    usedIn: ["Student-portal", "outreach-platform", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `{
  "status": "verified",
  "citations": ["module3_notes.pdf#p12"],
  "persisted_to": "postgresql://campaigns/42"
}`,
  },
];

export const VERIFIED_SKILLS: SkillItem[] = [
  {
    name: "Python",
    category: "Languages",
    tier: "Core Engineering",
    description: "Primary language for AI backends, ML inference services, RAG pipelines, and async automation.",
    project: "Student-portal & outreach-platform",
    application: "Built FastAPI services, document parsers, vector search modules, and pytest suites.",
  },
  {
    name: "TypeScript",
    category: "Languages",
    tier: "Core Engineering",
    description: "Strictly typed frontend engineering across modern React and Next.js applications.",
    project: "deepcipher.studio & Student-portal",
    application: "52.5% of total verified public codebase volume across 12+ Next.js & Vite apps.",
  },
  {
    name: "JavaScript",
    category: "Languages",
    tier: "Core Engineering",
    description: "Client-side interactivity, Vite bundling, and DOM tooling.",
    project: "Deepak-Paragi-Portfolio & signify-studio",
    application: "Interactive canvas signature tools, React UIs, and API integrations.",
  },
  {
    name: "Java",
    category: "Languages",
    tier: "Applied in Projects",
    description: "Enterprise backend APIs and role-based security using Java 21 and Spring Boot.",
    project: "Student-portal",
    application: "Auth, student/parent/admin role workflows, and Flyway-managed MySQL persistence.",
  },
  {
    name: "SQL",
    category: "Languages",
    tier: "Core Engineering",
    description: "Relational schema design, migrations, and transactional querying.",
    project: "Student-portal & outreach-platform",
    application: "PostgreSQL with Alembic and MySQL with Flyway migrations.",
  },
  {
    name: "RAG & ChromaDB",
    category: "AI / GenAI / ML",
    tier: "Core Engineering",
    description: "Chunking, dense embeddings, metadata filtering, and grounded document retrieval.",
    project: "Student-portal (ml/app/vector_store.py)",
    application: "Persistent ChromaDB vector retrieval paired with sentence-transformers and PyMuPDF.",
  },
  {
    name: "LLM Applications",
    category: "AI / GenAI / ML",
    tier: "Core Engineering",
    description: "Structured prompt orchestration across OpenAI SDK, OpenRouter, Claude API, and local Ollama.",
    project: "outreach-platform, ai-fitness-coach, Khans_Fitness",
    application: "Automated personalized email drafting, workout/diet generation, and local AI tutoring.",
  },
  {
    name: "Scikit-Learn & NLP",
    category: "AI / GenAI / ML",
    tier: "Core Engineering",
    description: "Classical ML classification pipelines with explainable feature weighting.",
    project: "cinepulse-ai-sentiment-analysis",
    application: "TF-IDF vectorization + Logistic Regression with NLTK preprocessing and joblib export.",
  },
  {
    name: "Pandas & NumPy",
    category: "AI / GenAI / ML",
    tier: "Core Engineering",
    description: "Structured dataset ingestion, spreadsheet parsing, and numerical preprocessing.",
    project: "outreach-platform & Student-portal",
    application: "Excel/CSV ingestion pipelines and vector/tabular data preparation.",
  },
  {
    name: "Ollama (Local LLMs)",
    category: "AI / GenAI / ML",
    tier: "Applied in Projects",
    description: "Local model serving and custom Modelfile tuning with benchmark harnesses.",
    project: "Student-portal (ml/app/ollama_client.py)",
    application: "Offline document summarization & Q&A evaluation via Modelfile.tutor and eval_harness.py.",
  },
  {
    name: "FastAPI",
    category: "Backend & Databases",
    tier: "Core Engineering",
    description: "High-performance async Python REST APIs with Pydantic validation and OpenAPI schemas.",
    project: "outreach-platform & Student-portal",
    application: "Serving ML/RAG inference endpoints and multi-tenant campaign APIs.",
  },
  {
    name: "Flask",
    category: "Backend & Databases",
    tier: "Applied in Projects",
    description: "Lightweight Python WSGI APIs with Gunicorn and CORS support.",
    project: "cinepulse-ai-sentiment-analysis",
    application: "Serving real-time sentiment classification endpoints to the React dashboard.",
  },
  {
    name: "Spring Boot 3",
    category: "Backend & Databases",
    tier: "Applied in Projects",
    description: "Java 21 REST backend with Spring Security, JPA, and JWT authentication.",
    project: "Student-portal",
    application: "Core educational portal service coordinating MySQL data and Python ML microservices.",
  },
  {
    name: "PostgreSQL & MySQL",
    category: "Backend & Databases",
    tier: "Core Engineering",
    description: "Production relational databases managed with SQLAlchemy/Alembic and Flyway.",
    project: "outreach-platform & Student-portal",
    application: "Storing multi-tenant campaign runs, student telemetry, and auth records.",
  },
  {
    name: "Next.js & React",
    category: "Frontend & Motion",
    tier: "Core Engineering",
    description: "App Router, React 18/19 interfaces, static exports, and full-stack TypeScript web apps.",
    project: "deepcipher.studio, Student-portal, outreach-platform",
    application: "Production dashboards, interactive UIs, and agency web platforms.",
  },
  {
    name: "Tailwind CSS & Framer Motion",
    category: "Frontend & Motion",
    tier: "Core Engineering",
    description: "Utility-first design systems paired with physics-based UI animations.",
    project: "deepcipher.studio, Khans_Fitness, cinepulse-ai-sentiment-analysis",
    application: "Dark-first interfaces, responsive layouts, and interactive state transitions.",
  },
  {
    name: "Three.js & GSAP",
    category: "Frontend & Motion",
    tier: "Applied in Projects",
    description: "Interactive 3D WebGL canvases and timeline-driven scroll choreography.",
    project: "deepcipher.studio, brown-sugar-dc, Student-portal",
    application: "React Three Fiber scenes and kinetic UI sequences.",
  },
  {
    name: "Docker & Docker Compose",
    category: "Developer Tools",
    tier: "Applied in Projects",
    description: "Multi-container orchestration for Python ML, Java/FastAPI backends, and databases.",
    project: "Student-portal & outreach-platform",
    application: "Containerized local stacks tying together frontend, backend, ML service, and DBs.",
  },
  {
    name: "Git & GitHub Actions",
    category: "Developer Tools",
    tier: "Core Engineering",
    description: "Version control, CI/CD pipelines, and automated GitHub Pages / telemetry workflows.",
    project: "deepakparagi & deepcipher-portfolio",
    application: "Automated daily GitHub GraphQL metric generation and static site deployments.",
  },
  {
    name: "pytest & Playwright",
    category: "Developer Tools",
    tier: "Applied in Projects",
    description: "Automated backend API tests and end-to-end browser verification.",
    project: "outreach-platform & Student-portal",
    application: "Async API unit tests (pytest-asyncio) and UI/a11y verification.",
  },
];
