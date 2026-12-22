export type ProjectCategory = "AI / ML" | "GenAI / LLM" | "Full Stack" | "Studio & Web";

export interface PortfolioProject {
  id: string;
  index: string;
  repoName: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  problem: string;
  architecture: string;
  implementation: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshot?: string;
  status: "Live Deployment" | "Verified Codebase" | "Architecture Concept";
  period: string;
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  position: [number, number, number];
  geometry: "icosahedron" | "box" | "octahedron" | "dodecahedron" | "torusKnot" | "sphere";
  color: string;
  purpose: string;
  implementation: string;
  protocols: string[];
  usedIn: string[];
  samplePayload: string;
}

export type SkillDomain =
  | "Programming"
  | "AI / ML"
  | "GenAI / LLM"
  | "Backend"
  | "Frontend"
  | "Databases"
  | "Developer Tools";

export interface SkillNode {
  id: string;
  name: string;
  domain: SkillDomain;
  tier: "Core Skill" | "Used in Implementation";
  description: string;
  project: string;
  practicalUse: string;
  position: [number, number, number];
}

export const PROFILE_INFO = {
  username: "deepakparagi",
  name: "Deepak Paragi",
  role: "AI Engineer · GenAI · LLM Applications · Full-Stack AI Systems",
  headline: "BUILDING INTELLIGENT SYSTEMS.",
  subline:
    "Engineering practical AI applications, intelligent systems, and software experiences.",
  company: "DeepCipher Studio / DeepCipherAI",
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
    index: "01",
    repoName: "Student-portal",
    title: "Smart Study Portal",
    tagline:
      "Multi-tier AI educational platform with local RAG, document ingestion, and factual quiz grounding.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "AI / ML", "Full Stack"],
    problem:
      "Students studying from dense PDFs, slides, and Word documents need grounded Q&A, study schedules, and factual quizzes without hallucinated answers.",
    architecture:
      "Four-tier decoupled system: Next.js 16 + React 19 + Three.js frontend, Spring Boot 3.4 (Java 21) + MySQL core service, and a FastAPI Python ML/RAG service.",
    implementation:
      "Implemented ml/app/main.py, ml/app/vector_store.py, and ml/app/ollama_client.py with PyMuPDF/python-docx parsing, sentence-transformers embeddings, persistent ChromaDB retrieval, Ollama inference, and eval_harness.py.",
    highlights: [
      "Document ingestion for PDF, DOCX, PPTX, and XLSX via PyMuPDF, python-docx, python-pptx, and openpyxl",
      "Persistent local ChromaDB vector store with metadata filtering and sentence-transformers embeddings",
      "Local LLM orchestration with Ollama + Modelfile.tutor and automated RAG test suites (test_rag_doc.py)",
      "Role-isolated Student, Parent, and Admin workflows backed by Spring Boot & Flyway-managed MySQL",
    ],
    stack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Sentence-Transformers",
      "Ollama",
      "PyMuPDF",
      "Next.js 16",
      "Spring Boot 3",
      "MySQL",
      "Docker",
    ],
    githubUrl: "https://github.com/deepakparagi/Student-portal",
    status: "Verified Codebase",
    period: "2026",
  },
  {
    id: "outreach-platform",
    index: "02",
    repoName: "outreach-platform",
    title: "Outreach Platform",
    tagline:
      "Multi-tenant AI email outreach engine with spreadsheet ingestion, LLM drafting, and idempotent dispatch.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Full Stack"],
    problem:
      "Manual outreach across spreadsheets does not scale when every message requires recipient context, file attachments, and safe pacing.",
    architecture:
      "Async FastAPI + SQLAlchemy + Alembic + PostgreSQL backend paired with a Next.js 15 + React 19 real-time campaign dispatch board and Docker Compose orchestration.",
    implementation:
      "Built spreadsheet column mapping via Pandas/OpenPyXL, OpenAI-compatible LLM letter drafting, Fernet credential encryption (cryptography), PyJWT auth, SlowAPI rate limits, and pytest-asyncio coverage.",
    highlights: [
      "Pandas & OpenPyXL ingestion with live row previews before dispatch",
      "Dry-run-first safety, crash-safe idempotency, and randomized human-paced delivery",
      "Encrypted provider key storage (Fernet) and PostgreSQL persistence via SQLAlchemy + Alembic",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "OpenAI SDK",
      "Pandas",
      "Next.js 15",
      "TypeScript",
      "Docker",
    ],
    githubUrl: "https://github.com/deepakparagi/outreach-platform",
    screenshot: "/images/projects/outreach-platform.png",
    status: "Verified Codebase",
    period: "2026",
  },
  {
    id: "cinepulse-ai",
    index: "03",
    repoName: "cinepulse-ai-sentiment-analysis",
    title: "CinePulse AI (SentimentAI)",
    tagline:
      "Explainable sentiment analysis platform pairing a Flask + Scikit-Learn NLP pipeline with a React 19 telemetry dashboard.",
    category: "AI / ML",
    categories: ["AI / ML", "Full Stack"],
    problem:
      "Analysts need fast, transparent sentiment predictions with clear polarity weighting rather than opaque model outputs.",
    architecture:
      "Flask 3 + Gunicorn inference API serving a serialized Scikit-Learn TF-IDF + Logistic Regression classifier connected to a React 19 + TypeScript + Recharts client.",
    implementation:
      "Trained and exported TF-IDF + Logistic Regression pipeline with NLTK preprocessing, Pandas, and joblib; integrated live sentiment momentum charts in React with Recharts and Framer Motion.",
    highlights: [
      "TF-IDF vectorization + Logistic Regression classifier for interpretable polarity scoring",
      "NLTK text preprocessing and joblib model persistence in Python",
      "Live React 19 analytics UI deployed on Vercel",
    ],
    stack: [
      "Python",
      "Flask",
      "Scikit-Learn",
      "NLTK",
      "Pandas",
      "React 19",
      "TypeScript",
      "Recharts",
    ],
    githubUrl: "https://github.com/deepakparagi/cinepulse-ai-sentiment-analysis",
    liveUrl: "https://cinepulse-ai-sentiment-analysis.vercel.app",
    screenshot: "/images/projects/cinepulse-ai.png",
    status: "Live Deployment",
    period: "2026",
  },
  {
    id: "ai-fitness-coach",
    index: "04",
    repoName: "ai-fitness-coach",
    title: "AI Fitness Coach",
    tagline:
      "Next.js 14 LLM coaching app generating structured 7-day workout & nutrition plans with voice playback and PDF export.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Full Stack"],
    problem:
      "Static fitness templates fail to personalize training volume and meal guidelines around individual user constraints.",
    architecture:
      "Next.js 14 + TypeScript full-stack app integrating OpenAI SDK / OpenRouter LLM generation, Web Speech API playback, and jsPDF client export.",
    implementation:
      "Structured prompt generation in TypeScript via openai SDK routed through OpenRouter, paired with Framer Motion transitions and responsive plan export.",
    highlights: [
      "Dynamic 7-day workout and diet plan synthesis via OpenAI SDK / OpenRouter",
      "Web Speech API voice readout and one-click jsPDF document export",
      "Production Vercel deployment",
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "OpenAI SDK",
      "OpenRouter",
      "Framer Motion",
      "jsPDF",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/deepakparagi/ai-fitness-coach",
    liveUrl: "https://ai-fitness-coach-cyan.vercel.app",
    screenshot: "/images/projects/ai-fitness-coach.png",
    status: "Live Deployment",
    period: "2026",
  },
  {
    id: "khans-fitness",
    index: "05",
    repoName: "Khans_Fitness",
    title: "Khan's Fitness AI Platform",
    tagline:
      "Production fitness platform integrating Claude API recommendations with Three.js and GSAP motion.",
    category: "GenAI / LLM",
    categories: ["GenAI / LLM", "Studio & Web", "Full Stack"],
    problem:
      "Transform a conventional gym site into an interactive coaching tool delivering personalized workout & nutrition guidance.",
    architecture:
      "Next.js + TypeScript web application pairing Claude API prompt workflows with React Three Fiber, GSAP, Zustand, and Radix UI.",
    implementation:
      "Implemented Claude API workout/BMI guidance alongside 3D scenes (Three.js / Drei) and GSAP scroll choreography.",
    highlights: [
      "Claude API integration for tailored workout & diet guidance",
      "Three.js / React Three Fiber visuals and GSAP animation timelines",
      "Deployed live on Vercel",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Claude API",
      "Three.js",
      "GSAP",
      "Zustand",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/deepakparagi/Khans_Fitness",
    liveUrl: "https://khans-fitness.vercel.app",
    screenshot: "/images/projects/khans-fitness.png",
    status: "Live Deployment",
    period: "2026",
  },
  {
    id: "deepcipher-studio",
    index: "06",
    repoName: "deepcipher.studio",
    title: "DeepCipher Studio",
    tagline:
      "Agency & AI systems platform engineered with Next.js, Three.js WebGL shaders, GSAP, and Lenis.",
    category: "Studio & Web",
    categories: ["Studio & Web", "Full Stack"],
    problem:
      "Build a flagship creative engineering platform representing DeepCipher Studio's AI systems and interactive WebGL capabilities.",
    architecture:
      "Next.js + TypeScript frontend utilizing React Three Fiber, Drei, postprocessing, ShaderGradient, GSAP, and Framer Motion.",
    implementation:
      "Engineered interactive 3D scenes, custom scroll synchronization with Lenis, Sharp image optimization, and Playwright checks.",
    highlights: [
      "Interactive WebGL scenes built with React Three Fiber & Three.js",
      "GSAP + Framer Motion choreography and Lenis smooth scroll",
      "Live production deployment on Vercel",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Framer Motion",
      "Playwright",
    ],
    githubUrl: "https://github.com/deepakparagi/deepcipher.studio",
    liveUrl: "https://deepcipher-studio.vercel.app",
    screenshot: "/images/projects/deepcipher-studio.png",
    status: "Live Deployment",
    period: "2026",
  },
];

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: "input",
    step: "01",
    title: "Input Layer",
    shortLabel: "Input Layer",
    position: [-5.5, 0.3, 0],
    geometry: "icosahedron",
    color: "#22d3ee",
    purpose:
      "Captures user prompts, multi-format documents (PDF, DOCX, PPTX, XLSX), and review streams with strict client-side schema validation.",
    implementation:
      "Built with Next.js 15/16, React Hook Form, and Zod schemas across Student-portal, outreach-platform, and CinePulse AI.",
    protocols: ["REST JSON", "Multipart Upload", "Zod Schema"],
    usedIn: ["Student-portal", "outreach-platform", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `{
  "source": "module_notes.pdf",
  "query": "Explain vector retrieval flow",
  "top_k": 5
}`,
  },
  {
    id: "gateway",
    step: "02",
    title: "API Gateway",
    shortLabel: "API Gateway",
    position: [-3.3, -0.45, 0.5],
    geometry: "box",
    color: "#6366f1",
    purpose:
      "Enforces JWT authentication, per-tenant rate limiting, Pydantic v2 validation, and encrypted credential handling before model invocation.",
    implementation:
      "FastAPI + SlowAPI + PyJWT + Fernet (outreach-platform), Spring Boot 3.4 + Spring Security (Student-portal), and Flask 3 (CinePulse AI).",
    protocols: ["FastAPI", "Pydantic v2", "JWT · SlowAPI"],
    usedIn: ["outreach-platform", "Student-portal", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `POST /v1/inference/query
Authorization: Bearer <verified_jwt>
RateLimit-Remaining: 59/min`,
  },
  {
    id: "retrieval",
    step: "03",
    title: "Retrieval Layer",
    shortLabel: "Retrieval Layer",
    position: [-1.1, 0.55, -0.4],
    geometry: "octahedron",
    color: "#8b5cf6",
    purpose:
      "Extracts raw document structure, splits text into overlapping semantic chunks, and normalizes tokens before vector lookup or ML scoring.",
    implementation:
      "PyMuPDF, python-docx, python-pptx, and openpyxl parse documents in Student-portal; NLTK + TF-IDF normalize text in CinePulse AI.",
    protocols: ["PyMuPDF", "Chunking", "NLTK · TF-IDF"],
    usedIn: ["Student-portal", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `extracted_pages: 24
chunks_indexed: 68
metadata: { material_id: 14, page: 12 }`,
  },
  {
    id: "vectordb",
    step: "04",
    title: "Embedding / Vector Database",
    shortLabel: "Vector DB",
    position: [1.1, -0.35, -0.3],
    geometry: "dodecahedron",
    color: "#22d3ee",
    purpose:
      "Encodes chunks into dense semantic embeddings and executes metadata-filtered top-k similarity search for factual grounding.",
    implementation:
      "sentence-transformers embedding pipeline backed by persistent ChromaDB collections in Student-portal/ml/app/vector_store.py.",
    protocols: ["ChromaDB", "Sentence-Transformers", "Cosine Top-K"],
    usedIn: ["Student-portal"],
    samplePayload: `collection: "study_materials"
hits: 5 (similarity >= 0.79)
filter: { material_id: 14 }`,
  },
  {
    id: "llm",
    step: "05",
    title: "LLM Inference",
    shortLabel: "LLM Inference",
    position: [3.3, 0.45, 0.4],
    geometry: "torusKnot",
    color: "#8b5cf6",
    purpose:
      "Synthesizes grounded answers, drafts structured outreach, or runs deterministic ML classification with strict prompt constraints.",
    implementation:
      "Local Ollama serving (Student-portal/ml/app/ollama_client.py), OpenAI/OpenRouter/Claude APIs (outreach-platform, ai-fitness-coach, Khans_Fitness), and Scikit-Learn Logistic Regression (CinePulse AI).",
    protocols: ["Ollama", "OpenAI · Claude API", "Scikit-Learn"],
    usedIn: ["Student-portal", "outreach-platform", "ai-fitness-coach", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `runtime: "ollama/local" | "openai-compatible"
eval_harness: "grounding_check=PASS"
latency_ms: 318`,
  },
  {
    id: "output",
    step: "06",
    title: "Output Layer",
    shortLabel: "Output Layer",
    position: [5.5, -0.2, 0],
    geometry: "sphere",
    color: "#38bdf8",
    purpose:
      "Streams structured responses with source references, persists state in relational databases, and updates interactive client visualizations.",
    implementation:
      "Persists runs and user telemetry in PostgreSQL (SQLAlchemy/Alembic) or MySQL (Flyway/JPA) and streams outputs to Next.js / Recharts UIs.",
    protocols: ["Streaming SSE", "PostgreSQL · MySQL", "React UI"],
    usedIn: ["Student-portal", "outreach-platform", "cinepulse-ai-sentiment-analysis"],
    samplePayload: `{
  "status": "verified",
  "citations": ["notes.pdf#p12"],
  "stored_in": "postgresql"
}`,
  },
];

export const VERIFIED_SKILLS: SkillNode[] = [
  {
    id: "python",
    name: "Python",
    domain: "Programming",
    tier: "Core Skill",
    description: "Primary engineering language for AI services, ML pipelines, RAG retrieval, and async APIs.",
    project: "Student-portal & outreach-platform",
    practicalUse: "FastAPI microservices, PyMuPDF document pipelines, ChromaDB indexing, and pytest suites.",
    position: [-3.2, 1.4, 0.4],
  },
  {
    id: "typescript",
    name: "TypeScript",
    domain: "Programming",
    tier: "Core Skill",
    description: "Strongly typed frontend architecture across Next.js App Router and React applications.",
    project: "deepcipher.studio & Student-portal",
    practicalUse: "52.5% of verified public codebase volume across production web interfaces.",
    position: [-2.4, 2.0, -0.6],
  },
  {
    id: "javascript",
    name: "JavaScript",
    domain: "Programming",
    tier: "Core Skill",
    description: "Client-side scripting, Vite builds, and browser canvas interactions.",
    project: "Deepak-Paragi-Portfolio & signify-studio",
    practicalUse: "Interactive React components and canvas-based UI tooling.",
    position: [-3.6, 0.5, -0.7],
  },
  {
    id: "sql",
    name: "SQL",
    domain: "Programming",
    tier: "Core Skill",
    description: "Relational schema design, migrations, and transactional querying.",
    project: "outreach-platform & Student-portal",
    practicalUse: "PostgreSQL (Alembic) and MySQL (Flyway) database schemas.",
    position: [-1.8, 1.1, 0.9],
  },
  {
    id: "java",
    name: "Java",
    domain: "Programming",
    tier: "Used in Implementation",
    description: "Java 21 backend API development within multi-service architectures.",
    project: "Student-portal",
    practicalUse: "Spring Boot 3.4 REST controllers, JWT security, and JPA persistence.",
    position: [-2.9, -0.3, 0.9],
  },
  {
    id: "scikit-learn",
    name: "Scikit-Learn & NLP",
    domain: "AI / ML",
    tier: "Core Skill",
    description: "Classical ML classification pipelines with TF-IDF, Logistic Regression, and NLTK.",
    project: "cinepulse-ai-sentiment-analysis",
    practicalUse: "Explainable movie review sentiment classification served via Flask.",
    position: [-0.4, 1.8, 0.7],
  },
  {
    id: "pandas-numpy",
    name: "Pandas & NumPy",
    domain: "AI / ML",
    tier: "Core Skill",
    description: "Tabular dataset ingestion, preprocessing, and numerical vector operations.",
    project: "outreach-platform & Student-portal",
    practicalUse: "Spreadsheet ingestion (CSV/XLSX) and ML feature pipelines.",
    position: [0.4, 2.2, -0.5],
  },
  {
    id: "rag",
    name: "RAG Pipelines",
    domain: "GenAI / LLM",
    tier: "Core Skill",
    description: "End-to-end document chunking, dense retrieval, and grounded generation.",
    project: "Student-portal (ml/app/vector_store.py)",
    practicalUse: "Grounded Q&A and factual quiz generation over student study materials.",
    position: [1.5, 1.5, 0.6],
  },
  {
    id: "llm-apps",
    name: "LLM Orchestration",
    domain: "GenAI / LLM",
    tier: "Core Skill",
    description: "Structured LLM workflows via OpenAI SDK, OpenRouter, Claude API, and Ollama.",
    project: "outreach-platform, ai-fitness-coach, Khans_Fitness",
    practicalUse: "Personalized campaign drafting, workout/diet synthesis, and local AI tutoring.",
    position: [2.4, 0.8, -0.4],
  },
  {
    id: "ollama",
    name: "Ollama & Sentence-Transformers",
    domain: "GenAI / LLM",
    tier: "Core Skill",
    description: "Local LLM serving and dense embedding generation with evaluation harnesses.",
    project: "Student-portal (ml/app/ollama_client.py)",
    practicalUse: "Offline inference via Modelfile.tutor and automated RAG evaluation.",
    position: [1.2, 0.5, -0.9],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    domain: "Backend",
    tier: "Core Skill",
    description: "High-performance async Python REST APIs with Pydantic validation.",
    project: "outreach-platform & Student-portal",
    practicalUse: "AI/ML inference services and multi-tenant campaign orchestration.",
    position: [0.1, -0.6, 0.9],
  },
  {
    id: "flask",
    name: "Flask",
    domain: "Backend",
    tier: "Used in Implementation",
    description: "Lightweight Python WSGI APIs with Gunicorn.",
    project: "cinepulse-ai-sentiment-analysis",
    practicalUse: "Serving NLP sentiment inference endpoints.",
    position: [-0.9, -1.2, 0.2],
  },
  {
    id: "spring-boot",
    name: "Spring Boot 3",
    domain: "Backend",
    tier: "Used in Implementation",
    description: "Structured Java backend with Spring Security and Flyway.",
    project: "Student-portal",
    practicalUse: "Role-based auth and data coordination with the Python ML service.",
    position: [-0.1, -1.6, -0.8],
  },
  {
    id: "nextjs-react",
    name: "Next.js & React",
    domain: "Frontend",
    tier: "Core Skill",
    description: "Modern React 18/19 and Next.js App Router web applications.",
    project: "deepcipher.studio, Student-portal, outreach-platform",
    practicalUse: "Interactive AI dashboards, studio platforms, and static exports.",
    position: [2.8, -0.6, 0.7],
  },
  {
    id: "three-gsap",
    name: "Three.js, R3F & GSAP",
    domain: "Frontend",
    tier: "Core Skill",
    description: "Interactive WebGL scenes, custom shaders, and scroll choreography.",
    project: "deepcipher.studio, Khans_Fitness, deepcipher-portfolio",
    practicalUse: "3D neural environments, spatial UI showcases, and motion systems.",
    position: [3.4, -1.4, -0.3],
  },
  {
    id: "tailwind-framer",
    name: "Tailwind CSS & Framer Motion",
    domain: "Frontend",
    tier: "Core Skill",
    description: "Architectural CSS systems and fluid micro-interactions.",
    project: "deepcipher.studio & cinepulse-ai-sentiment-analysis",
    practicalUse: "Dark-first interfaces and responsive layout transitions.",
    position: [2.1, -1.6, 0.2],
  },
  {
    id: "chromadb",
    name: "ChromaDB",
    domain: "Databases",
    tier: "Core Skill",
    description: "Persistent vector storage for semantic similarity retrieval.",
    project: "Student-portal",
    practicalUse: "Vector indexing and metadata-filtered RAG lookups.",
    position: [0.8, 0.1, 1.3],
  },
  {
    id: "postgres-mysql",
    name: "PostgreSQL & MySQL",
    domain: "Databases",
    tier: "Core Skill",
    description: "Relational persistence via SQLAlchemy/Alembic and JPA/Flyway.",
    project: "outreach-platform & Student-portal",
    practicalUse: "Transactional storage for campaigns, auth, and analytics.",
    position: [1.3, -0.8, -1.2],
  },
  {
    id: "docker",
    name: "Docker & Compose",
    domain: "Developer Tools",
    tier: "Used in Implementation",
    description: "Multi-container development and service orchestration.",
    project: "Student-portal & outreach-platform",
    practicalUse: "Tying together frontend, backend, ML services, and databases.",
    position: [-1.6, -1.8, -0.9],
  },
  {
    id: "git-actions",
    name: "Git, GitHub Actions & pytest",
    domain: "Developer Tools",
    tier: "Core Skill",
    description: "CI/CD workflows, automated telemetry sync, and async API testing.",
    project: "deepakparagi, deepcipher-portfolio, outreach-platform",
    practicalUse: "Automated GitHub Pages builds, daily GraphQL metrics, and backend tests.",
    position: [-2.6, -1.5, 0.1],
  },
];
