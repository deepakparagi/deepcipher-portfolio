# DeepCipher Portfolio — Interactive AI Engineering Lab

Interactive developer portfolio and AI systems command centre for **Deepak Paragi** (`@deepakparagi`), built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

- **Hero Command Centre:** Animated typing roles, live GitHub activity indicator, and operator identity panel.
- **Interactive Terminal:** Supports `help`, `about`, `skills`, `projects`, `github`, `contact`, and `clear` with `Tab` autocomplete and `↑`/`↓` command history.
- **Live GitHub Dashboard:** Real-time fetches from `https://api.github.com/users/deepakparagi` and public repositories with `localStorage` caching and rate-limit fallback.
- **Project Lab:** Filterable portfolio cards (`AI / ML`, `GenAI / LLM`, `Full Stack`, `Studio & Web`) with expandable architecture modal views.
- **AI System Architecture Lab:** Interactive 5-stage pipeline (`User Input → API Layer → Retrieval / NLP → AI Model → Response`) with live trace simulation and stage payload inspection.
- **Skill Explorer & Contact Experience:** Verified project-backed skills (no arbitrary percentages) and direct contact channels.

## Local Development

```bash
npm install
npm run dev
```

## Production Static Export

```bash
npm run typecheck
npm run build
```

Automated deployment to GitHub Pages runs via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.
