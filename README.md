# AIVERSE — Immersive 3D AI Developer Portfolio

An interactive 3D developer portfolio built with React, Three.js, React Three Fiber, Drei, Framer Motion, and custom CSS.

## Quick Start

```bash
npm install
npm run dev
```

## Editing Your Personal Information

All portfolio text, skills, education, projects, achievements, and contact links live in one file:

- `src/data/portfolioData.js`

Replace the `[PLACEHOLDER]` entries with your real details. Both the 3D floating islands, the scripted AI Guide (`AIVA`), the downloadable HTML resume (`src/utils/resumeDownload.js`), and **Recruiter Mode** read directly from this file.

## Features

- **Introduction Scene**: Custom Roblox-inspired blocky 3D avatar with floating companion drone, atmospheric lighting, particles, and hero CTAs.
- **Cinematic Intro Sequence**: Multi-phase animation triggered by **Enter Universe** (avatar entry, rising digital ground blocks, emerging neon skyline, glowing portal transition), with a **Skip Intro** button and `prefers-reduced-motion` support.
- **6 Floating Islands**:
  1. **About Me** — Identity, education, interests, goals
  2. **AI Universe** — Python, NumPy, Pandas, Data Science & AI/ML lab modules
  3. **Developer City** — Languages, Frontend, Backend, Databases & Tooling
  4. **Project Galaxy** — Clickable 3D project portals with full showcase modal
  5. **Achievements** — Certifications, workshops, accomplishments & milestones
  6. **Contact Portal** — Email, LinkedIn, GitHub, resume download & mailto composer
- **Game-Like Exploration**: `WASD` / Arrow keys + `Space` jump, mouse orbit camera, mobile touch D-pad, quick warp dock (`1`–`6`), and **Guided Exploration Tour**.
- **Interactive Guide (`AIVA`)**: Predefined interactive guide with island shortcuts and keyword-matched Q&A.
- **Recruiter Mode & 2D Fallback**: Instant toggle for a clean conventional portfolio view, also used automatically if WebGL is unavailable.

