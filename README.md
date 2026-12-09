# RAHUL — THE SERIES

A cinematic, streaming-inspired personal developer portfolio for **Rahul Kata** — Java Backend Developer (`Java 17`, `Spring Boot`, `Spring Cloud Gateway`, `Spring Security`, `Apache Kafka`, `Redis`, `PostgreSQL + pgvector`, `Spring AI`).

Adapted from the architecture and interactive experience of [Sushmitadasari/Portfolio_series](https://github.com/Sushmitadasari/Portfolio_series) into Rahul Kata's existing portfolio repository while using Rahul's resume, portfolio data, and public GitHub repositories (`Kata-rahul15`) as the authoritative sources of truth.

> A personal portfolio with a fictional streaming-series identity (`RAHUL ORIGINALS` / `RAHUL — THE SERIES`). It is not affiliated with Netflix or any streaming service and uses none of their logos.

## Project Presentation & Categorization

All seven engineering entries are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **AI Resume Analyzer & Resume Intelligence System** — Module of **TalentPrep** (`Resume-RAG-Service`)
2. **AI Interviewer & Interview Simulation System** — Module of **TalentPrep** (`interview-service`)
3. **Event-Driven Authentication System** — Standalone multi-module project (`Event-Driven-Authentication_System`)
4. **AI-Powered Job Discovery Platform** — Feature module within **TalentPrep** (`Resume-RAG-Service`, explicitly labeled as a module rather than an independent microservice)
5. **Banking Transaction Processing System** — Standalone backend (`banking-transaction-system`)
6. **Fake News Detection System** — 3-repository polyglot system (`fake-news-backend`, `fake-news-fastapi-ml`, `fake-news-frontend`)
7. **TalentPrep — Integrated Career Preparation Platform** — Flagship end-to-end microservices platform uniting Projects 1, 2, 4, and Gateway Auth (`TalentPrep-AI-Power-Career-Platform`, `TalentPrep-Frontend`)

## What's Inside

```text
src/
├── main.tsx                    # App entry point
├── App.tsx                     # Stages (opening → profile select → home) & lazy overlays
├── index.css                   # Dark cinema theme tokens, film grain, light streaks, reduced-motion
├── data/
│   └── portfolio.ts            # Single source of truth for profile, projects, skills, seasons & credentials
├── hooks/
│   ├── smoothScroll.tsx        # Lenis smooth scroll + overlay scroll lock
│   ├── sectionProgress.ts      # Real scroll-based viewing progress for Continue Exploring
│   └── useMedia.ts             # Pointer capability, reduced motion, and desktop media hooks
└── components/
    ├── OpeningSequence.tsx     # Black → RAHUL ORIGINALS → RAHUL → THE SERIES → portrait → ▶ PLAY
    ├── ProfileSelector.tsx     # "Who's watching?" (Rahul / Recruiter / Developer / Architect)
    ├── Navbar.tsx              # Auto-hiding header, section links, profile switcher, mobile menu
    ├── Hero.tsx                # Parallax emblem billboard, particles, light streaks, floating chips
    ├── PlayIntro.tsx           # ▶ Play Intro highlight reel (Space, ← →, Esc)
    ├── ContinueWatching.tsx    # Section rail with live viewing progress bars
    ├── About.tsx               # The Pilot — bio, education, Forage virtual experience & focus areas
    ├── Seasons.tsx / EpisodeCard.tsx  # Journey told across 5 Seasons and Episodes
    ├── Originals.tsx / ProjectCard.tsx # Desktop pinned horizontal scroll / touch rail of 7 Originals
    ├── ProjectModal.tsx        # Shared-element overlay with architecture, challenges, stack & previews
    ├── TopPicks.tsx            # Top 10 ranked engineering highlights
    ├── Skills.tsx              # 6-category Skill Universe with factual project cross-references
    ├── Achievements.tsx        # Credentials, Forage virtual experience & certifications rail
    ├── ResumeViewer.tsx / ResumeModal.tsx # Designed resume sheet, PDF viewer & download
    ├── FinalCTA.tsx            # TO BE CONTINUED… + Email, LinkedIn, GitHub & LeetCode CTAs
    ├── Poster.tsx / Rail.tsx / Scene.tsx / CustomCursor.tsx / fx.tsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Keyboard Shortcuts & Accessibility

- **Opening Sequence:** `Enter` or `Esc` skips directly to profile selection.
- **Play Intro Reel:** `Space` pauses/resumes, `←` / `→` navigates slides, `Esc` closes.
- **Project & Resume Overlays:** `Esc` closes and restores focus.
- **`prefers-reduced-motion`:** Disables Lenis smooth scroll, custom cursor, 3D tilt, particles, film grain, and pinned horizontal scrolling, and jumps the opening sequence to its final frame.
