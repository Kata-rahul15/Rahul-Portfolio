# Rahul Kata — Personal Developer Portfolio

[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Java](https://img.shields.io/badge/Focus-Java_%26_Spring_Boot-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](#technical-skills)

## Introduction

Hi, I'm **Rahul Kata** — a Computer Science and Engineering graduate (2026) focused on **Java Backend Development** and **Software Engineering**. This repository hosts my personal developer portfolio, designed as an interactive, streaming-inspired showcase of my backend systems, microservices architecture, AI-powered applications, technical skills, certifications, and resume.

## About Me

I am a 2026 Computer Science and Engineering graduate based in Hyderabad, India, with a strong focus on building reliable backend services and distributed systems in Java. During my academic journey and engineering projects, I have worked extensively with **Java**, **Spring Boot**, **microservices architecture**, **secure authentication**, **event-driven messaging**, and **AI-powered application workflows**.

My hands-on experience spans designing RESTful APIs, securing services with **Spring Security**, **JWT**, and **OAuth2**, coordinating asynchronous workflows with **Apache Kafka** and **Redis**, persisting relational and vector data with **PostgreSQL** and **`pgvector`**, and building tool-calling LLM integrations with **Spring AI**. I am also the creator of **TalentPrep**, an integrated AI career preparation platform built around Spring Cloud Gateway and independent Spring Boot microservices.

## Technical Skills

| Domain | Technologies |
| :--- | :--- |
| **Backend Engineering** | Java, Spring Boot, Spring AI 2.0 |
| **Security & Authentication** | Spring Security, JWT, OAuth2 |
| **Microservices & API Architecture** | Microservices, Spring Cloud Gateway, REST APIs |
| **Messaging & Caching** | Apache Kafka, Redis |
| **Databases & Vector Search** | PostgreSQL, pgvector, MySQL |
| **Infrastructure** | Docker |

## Featured Projects

### TalentPrep — Integrated Career Preparation Platform
*Flagship Microservices Platform* · [Backend Monorepo](https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform) · [Frontend Repo](https://github.com/Kata-rahul15/TalentPrep-Frontend) · [Live Demo](https://talent-prep-frontend.vercel.app/)

TalentPrep is an end-to-end AI career preparation platform that brings together identity management, resume intelligence, job discovery, and real-time interview simulation behind a unified React 19 interface.

```mermaid
flowchart LR
    Client["React 19 Client (Vercel)"] -->|REST & STOMP/WebSocket| Gateway["Spring Cloud Gateway :8080\n(CSRF + Fail-Closed Redis JWT Check)"]
    Gateway --> Auth["Authentication-Service :8081\n(JWT Cookies + OAuth2 + Redis)"]
    Gateway --> RAG["Resume-RAG-Service :8082\n(Apache Tika + pgvector + Spring AI + SerpApi)"]
    Gateway --> Interview["interview-service :8083\n(WebSocket + Coding Rounds + Async AI Eval)"]
    Interview -->|OpenFeign| RAG
```

Key capabilities implemented across the platform and showcased individually in this portfolio:

- **AI Resume Analyzer & Resume Intelligence System** (`Resume-RAG-Service`) — Asynchronous PDF/DOC/DOCX ingestion with Apache Tika, ATS evaluation and target-role extraction, 768-dimensional Gemini embeddings stored in PostgreSQL `pgvector` for RAG chat, a 5-tool Spring AI Career Agent with persisted memory, weighted resume-to-JD compatibility matching, and a 6-template Visual Resume Builder.
- **AI Interviewer & Interview Simulation System** (`interview-service`) — Real-time adaptive multi-round interview engine over STOMP/WebSocket with OpenFeign resume context retrieval, background AI grading workers, Monaco Editor coding rounds powered by OnlineCompiler.io, and Web Speech API voice interaction.
- **AI-Powered Job Discovery Platform** (`Resume-RAG-Service` module) — Resume-aware job search combining target roles extracted from the candidate's resume with SerpApi Google Jobs listings, Redis cache-aside retrieval, deduplication, and Career Agent tool integration.

---

### Event-Driven Authentication System
*Standalone Multi-Module Security System* · [GitHub Repository](https://github.com/Kata-rahul15/Event-Driven-Authentication_System)

A multi-module Maven authentication architecture (`auth-service`, `email-service`, and `common-events`) built with Java 17, Spring Boot, Spring Security, MySQL, and Redis.
- Stateless HS256 JWT access tokens in `HttpOnly` cookies paired with 7-day rotating database refresh tokens and Redis access-token revocation.
- Google and GitHub OAuth2 social login with custom handlers and primary verified-email resolution.
- Email OTP verification with Redis TTL storage, role-based access control, Thymeleaf HTML templates via Brevo SMTP, and a Kafka-ready `email-service` module structure.

---

### Banking Transaction Processing System
*ACID & Concurrency Control Backend* · [GitHub Repository](https://github.com/Kata-rahul15/banking-transaction-system)

A financial transaction processing backend engineered with Java 17, Spring Boot, Spring Data JPA, Hibernate, MySQL, and Apache Kafka.
- Protects concurrent deposits, withdrawals, and inter-account transfers using declarative `@Transactional` boundaries, `PESSIMISTIC_WRITE` row locks, and precision-safe `BigDecimal` arithmetic.
- Prevents circular-wait deadlocks during concurrent bidirectional transfers through deterministic ascending account-ID lock ordering.
- Publishes Kafka audit events strictly after database commit via `TransactionSynchronizationManager`, with OpenAPI/Swagger docs and JUnit 5 + Mockito tests.

---

### Fake News Detection System
*Polyglot Spring Boot + FastAPI NLP Platform* · [Spring Boot API](https://github.com/Kata-rahul15/fake-news-backend) · [FastAPI ML Service](https://github.com/Kata-rahul15/fake-news-fastapi-ml) · [Frontend](https://github.com/Kata-rahul15/fake-news-frontend) · [Live Demo](https://fake-news-frontend-ebon.vercel.app/)

A three-repository verification platform pairing a JWT-secured Spring Boot API and PostgreSQL persistence layer with a Dockerized Python FastAPI NLP service and React frontend. Supports text, URL, and image claim checks across English, Hindi, and Telugu using DistilBERT, IndicBERT, MarianMT translation, PaddleOCR/Tesseract, SentenceTransformers, and Google Fact Check integration.

## Portfolio Features

- **Cinematic Opening & Viewer Profiles:** Interactive opening sequence (`RAHUL ORIGINALS` / `RAHUL — THE SERIES`) with keyboard skip (`Enter` / `Esc`), followed by profile selection (`Rahul`, `Recruiter`, `Developer`, `Architect`) that dynamically adapts section ordering.
- **Interactive Highlight Reel:** Keyboard-navigable (`Space`, `←`, `→`, `Esc`) and touch-friendly project walkthrough modal.
- **Pinned Project Showcase & Deep-Dive Modals:** Horizontally scrollable project rail on desktop (touch carousel on mobile) where each project opens a detailed modal covering architecture, engineering challenges, key metrics, and source links.
- **Six-Category Skills Explorer:** Interactive two-column skills section organized across Languages, Frameworks & Libraries, Architecture & Security, Databases & AI, Tools & DevOps, and Core Concepts.
- **Journey Timeline, Top Picks & Credentials:** Education and engineering progression organized into seasons and episodes, highlighted engineering picks, and verified certifications.
- **Integrated Resume Viewer & Direct Email:** In-app PDF preview and download modal alongside one-click Gmail compose integration.
- **Accessibility & Motion Controls:** Built with Lenis smooth scrolling and `prefers-reduced-motion` support that disables non-essential motion, 3D tilt, and pinned scroll transitions when requested.

## Technology Stack

This portfolio frontend is built with:

- **Core:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Motion & Scrolling:** Framer Motion 12, Lenis
- **Linting & Type Checking:** ESLint 10, `tsc`

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Kata-rahul15/Rahul-Portfolio.git
cd Rahul-Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Runs TypeScript project checks (`tsc -b`) and builds for production |
| `npm run preview` | Serves the production build locally for verification |
| `npm run lint` | Runs ESLint across the repository |

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── projects/               # Project preview screenshots
│   │   ├── portrait.jpg            # Profile photograph
│   │   └── Rahul_Kata_Resume.pdf   # Downloadable resume
│   └── favicon.svg
├── src/
│   ├── components/                 # UI sections, modals, cards, navigation, and motion helpers
│   ├── data/
│   │   └── portfolio.ts            # Centralized profile, projects, skills, seasons, and links data
│   ├── hooks/                      # Smooth scroll, media query, and section progress hooks
│   ├── App.tsx                     # Root application state, stage flow, and lazy-loaded modals
│   ├── index.css                   # Theme tokens, typography, and layout styles
│   └── main.tsx                    # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Connect With Me

- **GitHub:** [github.com/Kata-rahul15](https://github.com/Kata-rahul15)
- **LinkedIn:** [linkedin.com/in/kata-rahul](https://www.linkedin.com/in/kata-rahul)
- **LeetCode:** [leetcode.com/u/kata-rahul](https://leetcode.com/u/kata-rahul/)
- **Email:** [katarahul8@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=katarahul8%40gmail.com)
- **Live Deployed Projects:** [TalentPrep](https://talent-prep-frontend.vercel.app/) · [Fake News Detection](https://fake-news-frontend-ebon.vercel.app/)
