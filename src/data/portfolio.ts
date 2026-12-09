/**
 * Central portfolio data — single source of truth derived from Rahul Kata's
 * existing portfolio, resume (RahulKata_resume.pdf), and verified GitHub repositories.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Rahul Kata',
  displayName: 'Rahul Kata',
  firstName: 'RAHUL',
  heroTitle: 'RAHUL KATA',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the start of the opening sequence. */
  originalLabel: 'RAHUL ORIGINALS',
  role: 'Java Backend Developer',
  tagline: ['Java Backend Developer', 'Spring Boot & Microservices', 'Spring AI & Distributed Systems'],
  intro:
    'A B.Tech Computer Science graduate (2026) and Java Backend Developer building secure microservices, concurrency-safe banking backends, event-driven authentication, and Spring AI + RAG platforms with Java 17, Spring Boot, Kafka, Redis, and PostgreSQL.',
  aboutQuote:
    "I'm Rahul Kata, a 2026 Computer Science Engineering graduate focused on Java backend development. I enjoy building applications using Java, Spring Boot, microservices, and AI technologies.",
  location: 'Hyderabad, India',
  email: 'katarahul8@gmail.com',
  phone: '+91 9392068519',
  links: {
    linkedin: 'https://www.linkedin.com/in/kata-rahul',
    github: 'https://github.com/Kata-rahul15',
    leetcode: 'https://leetcode.com/u/kata-rahul/',
  },
  resumePdf: '/assets/Rahul_Kata_Resume.pdf',
  portrait: {
    src: '/assets/portrait.jpg',
    alt: 'Portrait of Rahul Kata',
  },
  interests: [
    'Distributed Systems & Microservices',
    'Concurrency & ACID Transactions',
    'Spring AI & RAG Pipelines',
    'Cloud-Native Backend Security',
  ],
};

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

export const education = [
  {
    school: 'Vignana Bharathi Institute of Technology',
    place: 'Ghatkesar',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    period: '2022 – 2026',
    score: 'CGPA 7.88',
  },
  {
    school: 'Sri Chaitanya Junior College',
    place: 'ECIL',
    degree: 'XII (Intermediate)',
    period: '2020 – 2022',
    score: '83%',
  },
  {
    school: 'Balaji High School',
    place: 'Malkajgiri',
    degree: 'SSC (Secondary Schooling)',
    period: '2019 – 2020',
    score: 'GPA 9.5',
  },
];

export const experience = [
  {
    company: 'JP Morgan Chase & Co.',
    role: 'Software Engineering Virtual Experience (Forage)',
    place: 'Virtual Experience Program',
    period: 'Forage',
    note: 'Virtual experience program on the Forage platform (forage-midas repository), not employment.',
    points: [
      'Completed practical software engineering tasks involving backend development and system design.',
      'Applied programming concepts to financial data processing and debugging scenarios.',
      'Gained exposure to industry coding standards, Git workflows, and software development practices.',
    ],
  },
];

export type ProjectHighlight = { value: string; label: string };
export type RepoLink = { label: string; url: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  genre: string;
  parentPlatform?: string;
  featured: boolean;
  logline: string;
  detailedDescription: string;
  stack: string[];
  architecture: string[];
  build: string[];
  features: string[];
  challenges: { problem: string; solution: string }[];
  highlights: ProjectHighlight[];
  github: string;
  additionalRepos?: RepoLink[];
  liveDemo?: string;
  previewImage?: string;
  palette: Palette;
  motif: 'rag' | 'interview' | 'auth' | 'jobs' | 'ledger' | 'verify' | 'platform';
};

export const projects: Project[] = [
  {
    id: 'ai-resume-intelligence',
    title: 'AI Resume Analyzer & Resume Intelligence System',
    category: 'AI & RAG Backend',
    year: '2026',
    genre: 'Spring AI • pgvector RAG • Resume Builder',
    parentPlatform: 'Module of TalentPrep (Resume-RAG-Service)',
    featured: true,
    logline:
      'Asynchronous resume parsing, ATS scoring, Gemini-embedded pgvector RAG chat, tool-calling AI Career Agent, and multi-template Resume Builder.',
    detailedDescription:
      'Engineered as the Resume-RAG-Service microservice within TalentPrep, transforming uploaded PDF, DOC, and DOCX resumes into structured candidate profiles, ATS evaluations, semantic vector stores, and versioned builder documents.',
    stack: [
      'Java 17',
      'Spring Boot 4.1',
      'Spring AI 2.0',
      'PostgreSQL',
      'pgvector',
      'Apache Tika',
      'Google Gemini Embeddings',
      'Groq LLM',
      'Redis',
      'Supabase Storage',
      'React 19',
      'TypeScript',
    ],
    architecture: [
      'Client requests pass through Spring Cloud Gateway with trusted user identity headers (`X-User-Id`, `X-User-Email`) enforcing strict per-user resume ownership.',
      'Asynchronous ingestion stores files in Supabase Storage (or local profile), parses text via Apache Tika 2.9.2, extracts structured JSON & ATS scores via Groq LLM (`openai/gpt-oss-120b`), and indexes 768-dim Gemini embeddings (`gemini-embedding-001`) in PostgreSQL pgvector.',
      'Spring AI Career Agent (`qwen/qwen3.8-27b`) orchestrates 5 bounded server-side tools with PostgreSQL-backed conversation memory and prompt-injection isolation.',
    ],
    build: [
      'Built asynchronous PDF/DOC/DOCX ingestion (up to 10 MB) with Apache Tika text normalization and persisted AI analysis so repeated dashboard visits skip redundant LLM calls.',
      'Implemented semantic chunking and vector retrieval using Google Gemini embeddings (768 dimensions) stored in PostgreSQL with pgvector and configurable top-k / similarity thresholds.',
      'Developed a tool-calling AI Career Agent exposing 5 bounded server-side tools (`getResumeProfile`, `searchResumeEvidence`, `searchJobs`, `findJobsForMe`, `getJobDetails`) with PostgreSQL conversation memory.',
      'Added weighted Resume-to-JD compatibility matching (60% required skills, 20% preferred skills, 20% responsibilities) and backend support for a 6-template Visual Resume Builder with version snapshots and restore.',
    ],
    features: [
      'Multi-format resume upload (PDF, DOC, DOCX up to 10 MB) & Apache Tika parsing',
      'Structured profile extraction & ATS evaluation with target-role derivation',
      'pgvector semantic search & resume-grounded RAG Q&A',
      '5-tool AI Career Agent with persisted conversation memory',
      '6-template Visual Resume Builder with undo/redo, version snapshots & PDF export',
    ],
    challenges: [
      {
        problem: 'Preventing slow upload responses while running Tika extraction, LLM analysis, and vector embedding.',
        solution: 'Executed the ingestion pipeline asynchronously after storing metadata, allowing immediate status polling via `/api/resumes/{id}`.',
      },
      {
        problem: 'Protecting the tool-calling AI Career Agent from prompt injection embedded in uploaded resumes.',
        solution: 'Treated resume text as untrusted input, bounded tool execution per request, and deduplicated evidence queries.',
      },
    ],
    highlights: [
      { value: '768-dim', label: 'Gemini pgvector embeddings' },
      { value: '5 Tools', label: 'Bounded Spring AI agent' },
      { value: '6 Templates', label: 'Versioned resume builder' },
      { value: '60/20/20', label: 'Weighted JD matching' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/resume-analysis.png',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'rag',
  },
  {
    id: 'ai-interview-studio',
    title: 'AI Interviewer & Interview Simulation System',
    category: 'Real-Time AI & WebSocket',
    year: '2026',
    genre: 'WebSocket/STOMP • Monaco Editor • Async AI',
    parentPlatform: 'Module of TalentPrep (interview-service)',
    featured: true,
    logline:
      'Adaptive multi-round AI interview studio with STOMP-over-WebSocket orchestration, durable async evaluation workers, Monaco coding rounds, and Web Speech API voice interaction.',
    detailedDescription:
      'Built as the real-time interview-service microservice inside TalentPrep, combining server-controlled session lifecycles, OpenFeign resume context retrieval, background AI grading workers, and OnlineCompiler.io coding execution.',
    stack: [
      'Java 17',
      'Spring Boot 4.1',
      'Spring AI 2.0',
      'Spring WebSocket',
      'STOMP',
      'Spring Cloud OpenFeign',
      'PostgreSQL',
      'Groq LLM',
      'OnlineCompiler.io',
      'Monaco Editor',
      'Web Speech API',
      'React 19',
    ],
    architecture: [
      'Hybrid communication: REST APIs manage session setup, code runs, and reports while STOMP over WebSocket (`/ws/interviews`) streams commands (`/app/interviews/{sessionId}/commands`) and events (`/user/queue/interviews/events`).',
      'Durable async pipeline persists answers and returns `202 Accepted`, then coordinates Answer Evaluation, Follow-Up Decision/Generation, and Next-Question Preparation workers with DB locking and post-commit event publishing.',
      'Authenticated OpenFeign client fetches candidate context from Resume-RAG-Service using constant-time validated internal service tokens (`X-Internal-Service-Token`).',
    ],
    build: [
      'Engineered multi-round interviews (Technical, Coding, Project, System Design, Behavioral) across Easy, Medium, Hard, and Mixed adaptive difficulty with server-side session expiration and idempotency keys.',
      'Implemented durable asynchronous evaluation workers with canonical entity-lock ordering and automatic task recovery (up to 3 retries) so AI latency never blocks client turns.',
      'Integrated Monaco Editor (`@monaco-editor/react`) and OnlineCompiler.io for deterministic test-case grading across Java, Python, C++, JavaScript, TypeScript, and C with hidden test cases masked from client responses.',
      'Built browser-side voice interaction using the Web Speech API (speech-to-text recognition + text-to-speech playback) alongside pre-interview camera/mic checks and post-interview transcripts & reports.',
    ],
    features: [
      '5 interview categories (Technical, Coding, Project, System Design, Behavioral)',
      'STOMP-over-WebSocket live events with JWT expiry & `/current-state` reconnect sync',
      'Browser Web Speech API voice interaction + manual text fallback',
      'Monaco Editor coding workspace & OnlineCompiler.io hidden-test grading',
      'Post-interview transcripts, round breakdowns & performance reports',
    ],
    challenges: [
      {
        problem: 'Keeping interview state consistent when AI evaluation, follow-up checks, and next-question prep run concurrently.',
        solution: 'Introduced a Question Flow Coordinator with database locking, canonical entity-lock ordering, and post-commit STOMP event publication.',
      },
      {
        problem: 'Preventing LLM grading bias on programming challenges.',
        solution: 'Evaluated code deterministically via OnlineCompiler.io execution against visible sample tests and server-masked hidden test cases.',
      },
    ],
    highlights: [
      { value: '5 Rounds', label: 'Tech, Coding, System Design, HR' },
      { value: '6 Runtimes', label: 'Java, Py, C++, JS, TS, C' },
      { value: 'STOMP WS', label: 'Real-time event streaming' },
      { value: '3 Retries', label: 'Durable async task recovery' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/interview-studio.png',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'interview',
  },
  {
    id: 'event-driven-auth',
    title: 'Event-Driven Authentication System',
    category: 'Security & Distributed Auth',
    year: '2026',
    genre: 'Spring Security • JWT • OAuth2 • Kafka • Redis',
    parentPlatform: 'Standalone Multi-Module Maven Project',
    featured: true,
    logline:
      'Production-style authentication architecture featuring stateless JWT cookies, rotating refresh tokens, Google/GitHub OAuth2, Redis OTP & revocation, and Kafka-ready email modules.',
    detailedDescription:
      'A multi-module Maven authentication repository (`Event-Driven-Authentication_System` with `auth-service`, `email-service`, and `common-events`) demonstrating stateless security, OAuth2 social login, Redis caching/blacklisting, and decoupled notification module structure.',
    stack: [
      'Java 17',
      'Spring Boot 4.0.3',
      'Spring Security',
      'JWT (JJWT)',
      'OAuth2 (Google & GitHub)',
      'Redis',
      'Apache Kafka',
      'MySQL',
      'Spring Data JPA',
      'Thymeleaf',
      'Brevo SMTP',
      'Maven Multi-Module',
    ],
    architecture: [
      'Multi-module Maven layout separating `auth-service` (identity lifecycle & security), `email-service` (configured with `spring-kafka`, `spring-boot-starter-mail`, and Thymeleaf), and `common-events` (shared contract module).',
      'Stateless security chain validates HS256 JWT access tokens (15m) from `HttpOnly` `SameSite` cookies alongside rotating 7-day database-persisted refresh tokens and Redis access-token blacklisting.',
      'Also evolved into TalentPrep’s `Authentication-Service` behind Spring Cloud Gateway with double-submit cookie CSRF protection and fail-closed Redis revocation.',
    ],
    build: [
      'Implemented registration, login, logout, email OTP verification, and password reset workflows backed by BCrypt password hashing and 5-minute TTL Redis OTP storage.',
      'Configured Spring Security OAuth2 Client for Google and GitHub login with custom success/failure handlers and verified-email resolution.',
      'Built method-level Role-Based Access Control (RBAC) and Thymeleaf HTML email templates delivered via Brevo SMTP.',
      'Structured `email-service` with `spring-kafka` and `common-events` alongside `auth-service` to decouple transactional email workflows (note: active email dispatch in `auth-service` uses `EmailService` while the Kafka consumer module is scaffolded).',
    ],
    features: [
      'HS256 JWT access tokens (15m) & rotating refresh tokens (7d) in HttpOnly cookies',
      'Google & GitHub OAuth2 authentication with custom handlers',
      'Redis OTP verification caching & logout token revocation',
      'Role-Based Access Control & Thymeleaf transactional email templates',
      'Multi-module Maven structure (`auth-service`, `email-service`, `common-events`)',
    ],
    challenges: [
      {
        problem: 'Allowing immediate logout invalidation despite using stateless JWT access tokens.',
        solution: 'Combined short-lived 15-minute access tokens with Redis token blacklisting and persistent refresh-token rotation.',
      },
      {
        problem: 'Handling GitHub accounts with private profile email settings during OAuth2 login.',
        solution: 'Resolved primary verified email addresses cleanly during OAuth2 authentication before issuing unified session cookies.',
      },
    ],
    highlights: [
      { value: '15m / 7d', label: 'Access & rotating refresh TTL' },
      { value: '3 Modules', label: 'auth, email, common-events' },
      { value: 'OAuth2', label: 'Google & GitHub social login' },
      { value: 'Redis', label: 'OTP TTL & token blacklist' },
    ],
    github: 'https://github.com/Kata-rahul15/Event-Driven-Authentication_System',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'auth',
  },
  {
    id: 'ai-job-discovery',
    title: 'AI-Powered Job Discovery Platform',
    category: 'Search & Role Matching',
    year: '2026',
    genre: 'SerpApi Google Jobs • Redis Cache • Target-Role AI',
    parentPlatform: 'Feature Module within TalentPrep (Resume-RAG-Service)',
    featured: true,
    logline:
      'Resume-aware job discovery powered by LLM-derived target roles, SerpApi Google Jobs integration, Redis cache-aside retrieval, and pgvector JD compatibility scoring.',
    detailedDescription:
      'Implemented as an integrated capability inside TalentPrep’s Resume-RAG-Service (not a standalone microservice or separate repository). Combines resume-derived target roles with SerpApi Google Jobs search, Redis caching, deduplication, and Career Agent job tools.',
    stack: [
      'Java 17',
      'Spring Boot 4.1',
      'Spring AI 2.0',
      'SerpApi (Google Jobs)',
      'Redis',
      'PostgreSQL',
      'pgvector',
      'React 19',
      'TypeScript',
    ],
    architecture: [
      'Exposed under `/api/resumes/jobs/*` and `/api/job-descriptions/*` inside `Resume-RAG-Service`, routed through Spring Cloud Gateway.',
      'Caches search responses and job detail payloads in Redis (30-minute default TTL) with fallback broader queries when initial search filters return zero listings.',
      'Connects directly to the AI Career Agent via `findJobsForMe`, `searchJobs`, and `getJobDetails` server-side tools.',
    ],
    build: [
      'Built "AI Find Jobs for Me" (`/api/resumes/jobs/for-me`) using up to two evidence-backed target roles extracted from the candidate’s active resume.',
      'Executed independent multi-role queries against SerpApi Google Jobs, then merged and deduplicated job listings across searches.',
      'Implemented manual job search (`/api/resumes/jobs/search`) supporting role, location, and recency filters plus cache-aside Redis caching.',
      'Integrated saved job-description management and asynchronous pgvector-backed resume-to-JD matching.',
    ],
    features: [
      'AI Find Jobs for Me driven by resume-derived target roles',
      'Manual Google Jobs search with role, location & recency filters',
      'Multi-role merge, deduplication & broader-query fallback',
      'Redis cache-aside retrieval (30m TTL) for search & job details',
      'Direct integration with AI Career Agent tools & JD match scoring',
    ],
    challenges: [
      {
        problem: 'Minimizing external SerpApi quota consumption and latency for repeated job searches.',
        solution: 'Added Redis cache-aside storage with configurable TTLs for both search results and individual job details.',
      },
      {
        problem: 'Avoiding duplicate listings when querying multiple target roles derived from one resume.',
        solution: 'Executed per-role queries and merged results through a deduplication pass before returning listings to the client.',
      },
    ],
    highlights: [
      { value: 'SerpApi', label: 'Google Jobs integration' },
      { value: '30m TTL', label: 'Redis cache-aside layer' },
      { value: '2 Roles', label: 'Resume-derived target search' },
      { value: '3 Agent Tools', label: 'Search, for-me & job details' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/job-discovery.png',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'jobs',
  },
  {
    id: 'banking-transaction-system',
    title: 'Banking Transaction Processing System',
    category: 'Financial & Concurrency Control',
    year: '2026',
    genre: 'ACID • Pessimistic Locking • Apache Kafka',
    parentPlatform: 'Standalone Backend Repository',
    featured: true,
    logline:
      'ACID-compliant Spring Boot banking engine using PESSIMISTIC_WRITE locks, deterministic lock ordering for deadlock prevention, BigDecimal precision, and post-commit Kafka events.',
    detailedDescription:
      'A high-integrity financial transaction backend engineered in Java 17 and Spring Boot 3.1.5 to guarantee balance consistency under concurrent deposits, withdrawals, and inter-account transfers.',
    stack: [
      'Java 17',
      'Spring Boot 3.1.5',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'Apache Kafka',
      'Springdoc OpenAPI',
      'Lombok',
      'JUnit 5',
      'Mockito',
    ],
    architecture: [
      'Layered architecture (`AccountController` -> `AccountService` -> `AccountRepository` / `TransactionRepository` -> MySQL) with declarative `@Transactional` boundaries.',
      'Uses `@Lock(LockModeType.PESSIMISTIC_WRITE)` (`findByIdForUpdate`) and sorts account IDs (`Math.min` -> `Math.max`) prior to locking during transfers to eliminate deadlocks.',
      'Registers `TransactionSynchronizationManager` callbacks so Kafka audit events publish strictly after database commit.',
    ],
    build: [
      'Implemented REST APIs for account creation, account lookup, deposits, withdrawals, transfers, and transaction audit history with OpenAPI/Swagger documentation.',
      'Prevented lost updates and negative balances using `@Transactional` rollback semantics, `PESSIMISTIC_WRITE` row locks, and `BigDecimal` arithmetic.',
      'Eliminated circular-wait deadlocks on concurrent bidirectional transfers by acquiring database locks in deterministic ascending account-ID order.',
      'Added structured global exception handling (`AccountNotFoundException`, `InsufficientBalanceException`) and JUnit 5 + Mockito tests.',
    ],
    features: [
      'Account management & full transaction audit history (`DEPOSIT`, `WITHDRAW`, `TRANSFER`)',
      '`PESSIMISTIC_WRITE` database locking for concurrency safety',
      'Sorted account-ID locking order to prevent transfer deadlocks',
      'Post-commit Apache Kafka event publishing via `TransactionSynchronizationManager`',
      'Precision-safe `BigDecimal` balances & Swagger/OpenAPI UI',
    ],
    challenges: [
      {
        problem: 'Concurrent bidirectional transfers (A→B and B→A) causing database deadlocks under pessimistic locking.',
        solution: 'Sorted account IDs deterministically before acquiring `PESSIMISTIC_WRITE` locks so all threads lock in the same global order.',
      },
      {
        problem: 'Preventing ghost Kafka events if a database transaction rolls back after service logic runs.',
        solution: 'Deferred Kafka event emission via `TransactionSynchronizationManager` until `afterCommit`.',
      },
    ],
    highlights: [
      { value: 'ACID', label: '@Transactional rollback safety' },
      { value: 'PESSIMISTIC', label: 'Sorted-order row locking' },
      { value: 'After-Commit', label: 'Kafka audit publishing' },
      { value: 'JUnit 5', label: 'Tested with Mockito' },
    ],
    github: 'https://github.com/Kata-rahul15/banking-transaction-system',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'ledger',
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection System',
    category: 'Security & Multilingual NLP',
    year: '2026',
    genre: 'Spring Security • FastAPI ML • DistilBERT & IndicBERT',
    parentPlatform: '3-Repo Polyglot Architecture (Backend + FastAPI ML + React)',
    featured: true,
    logline:
      'Polyglot verification platform pairing a JWT-secured Spring Boot API with a Dockerized FastAPI NLP service using DistilBERT, IndicBERT (Hindi/Telugu), MarianMT, OCR, and Google Fact Check.',
    detailedDescription:
      'A three-repository full-stack verification platform uniting a Spring Boot 3.2.3 security & persistence API (`fake-news-backend`), a Dockerized Python FastAPI ML service (`fake-news-fastapi-ml`), and a deployed React frontend (`fake-news-frontend`).',
    stack: [
      'Java 17',
      'Spring Boot 3.2.3',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'PostgreSQL',
      'Python',
      'FastAPI',
      'PyTorch',
      'DistilBERT',
      'IndicBERT',
      'MarianMT',
      'SentenceTransformers',
      'PaddleOCR / Tesseract',
      'React',
      'Tailwind CSS',
    ],
    architecture: [
      'React frontend (`fake-news-frontend`, deployed on Vercel) sends authenticated requests to `fake-news-backend` (Spring Boot + JWT filter + RBAC + PostgreSQL).',
      'Spring Boot routes `text`, `url`, and `image` verification payloads (`/api/predict`) to the Dockerized `fake-news-fastapi-ml` service (`/predict`, `/predict_url`, `/predict_image`).',
      'FastAPI pipeline detects language (English, Hindi, Telugu), normalizes Indic script, translates via MarianMT when needed, runs transformer inference, and cross-checks evidence with SentenceTransformers + Google Fact Check API.',
    ],
    build: [
      'Built `fake-news-backend` with Spring Security, custom JWT filters, RBAC, prediction history, community posts/comments/voting, and admin endpoints backed by PostgreSQL.',
      'Engineered `fake-news-fastapi-ml` supporting raw text, article URL scraping (`BeautifulSoup` + `readability-lxml`), and image OCR (`PaddleOCR` + `Tesseract`).',
      'Integrated multilingual NLP models (`distilbert_english`, `indicbert_hi_te`, `marian_mul_en`) alongside `SentenceTransformer` similarity, `VADER` sentiment, and Google Fact Check Tools API lookups.',
      'Connected the deployed React client (`fake-news-frontend-ebon.vercel.app`) with Tailwind CSS, Radix UI, and Recharts visualizations.',
    ],
    features: [
      'Three verification modes: raw text, article URL extraction & image OCR',
      'Multilingual support for English, Hindi & Telugu (DistilBERT, IndicBERT, MarianMT)',
      'Semantic evidence matching (SentenceTransformers) & Google Fact Check API integration',
      'Stateless JWT authentication, RBAC, prediction history & community discussion',
      'Live Vercel frontend paired with Dockerized FastAPI ML service',
    ],
    challenges: [
      {
        problem: 'Verifying claims submitted across English, Hindi, and Telugu from messy web articles or screenshots.',
        solution: 'Combined `langdetect` + Unicode script fallback, IndicNLP normalization, `readability-lxml` DOM extraction, and PaddleOCR/Tesseract.',
      },
      {
        problem: 'Securing user verification history, community voting, and ML inference calls cleanly.',
        solution: 'Separated stateless JWT/RBAC persistence in Spring Boot from the Python FastAPI model runtime.',
      },
    ],
    highlights: [
      { value: '3 Repos', label: 'Spring Boot + FastAPI + React' },
      { value: 'EN / HI / TE', label: 'DistilBERT & IndicBERT' },
      { value: '3 Inputs', label: 'Text, URL scrape & OCR' },
      { value: 'Live Demo', label: 'Deployed on Vercel' },
    ],
    github: 'https://github.com/Kata-rahul15/fake-news-backend',
    additionalRepos: [
      { label: 'FastAPI ML Repo', url: 'https://github.com/Kata-rahul15/fake-news-fastapi-ml' },
      { label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/fake-news-frontend' },
    ],
    liveDemo: 'https://fake-news-frontend-ebon.vercel.app/',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff5a76' },
    motif: 'verify',
  },
  {
    id: 'talentprep-platform',
    title: 'TalentPrep — Integrated Career Preparation Platform',
    category: 'Flagship Microservices Platform',
    year: '2026',
    genre: 'Spring Cloud Gateway • 4 Microservices • React 19',
    parentPlatform: 'Flagship Platform uniting Projects 1, 2, 4 & Gateway Auth',
    featured: true,
    logline:
      'End-to-end AI career platform uniting Spring Cloud Gateway, Authentication, Resume-RAG, and Interview microservices behind one React 19 client.',
    detailedDescription:
      'TalentPrep is the overarching microservices architecture that integrates the AI Resume Intelligence & Job Discovery modules (Resume-RAG-Service), the Real-Time Interview Studio (interview-service), and centralized Identity & Access Management (Authentication-Service) behind a reactive Spring Cloud Gateway.',
    stack: [
      'Java 17',
      'Spring Boot 4.x',
      'Spring Cloud Gateway',
      'Spring WebFlux',
      'Spring AI 2.0',
      'Spring Security',
      'OpenFeign',
      'WebSocket/STOMP',
      'PostgreSQL + pgvector',
      'Redis',
      'Docker',
      'React 19',
      'TypeScript',
      'Vite 8',
    ],
    architecture: [
      'Single public entry point: React 19 SPA sends all REST (`Axios`) and WebSocket (`STOMP`) traffic exclusively through Spring Cloud Gateway (WebFlux, port `8080`).',
      'Gateway enforces double-submit cookie CSRF (`X-XSRF-TOKEN`), fail-closed Redis JWT revocation checks, and trusted identity header injection (`X-Authenticated-User-Id`, `X-User-Email`) to `Authentication-Service` (`8081`), `Resume-RAG-Service` (`8082`), and `interview-service` (`8083`).',
      'Asynchronous cold-start wake-up & readiness probing tracks each downstream service independently (`NOT_STARTED`, `WAKING`, `READY`, `UNAVAILABLE`) with exponential backoff and jitter.',
    ],
    build: [
      'Designed the reactive Spring Cloud Gateway routing, CORS, CSRF double-submit protection, and WebSocket upgrade proxying so downstream services remain private.',
      'Implemented fail-closed Redis token-revocation checks and stripped caller-supplied identity headers at the gateway boundary before propagating verified claims.',
      'Built the asynchronous service wake-up coordinator (`/api/system/wakeup` & `/status`) paired with a frontend readiness guard for cloud cold starts.',
      'Connected all modules into a cohesive React 19 + TypeScript workspace deployed on Vercel with independent Dockerfiles per Java microservice.',
    ],
    features: [
      'Reactive Spring Cloud Gateway unifying 3 domain microservices',
      'Fail-closed Redis JWT revocation & double-submit CSRF protection',
      'Asynchronous cold-start readiness probing with exponential backoff',
      'Internal OpenFeign service-to-service communication & Docker builds',
      'Live Vercel frontend connecting Auth, Resume RAG, Jobs & AI Interviews',
    ],
    challenges: [
      {
        problem: 'Handling multi-service cloud cold starts gracefully before users attempt to log in or start interviews.',
        solution: 'Implemented asynchronous gateway health probes with exponential backoff, jitter, and a frontend readiness screen.',
      },
      {
        problem: 'Preventing identity spoofing between the browser and downstream microservices.',
        solution: 'Stripped external identity headers at Spring Cloud Gateway and injected verified identity claims only after JWT & Redis checks.',
      },
    ],
    highlights: [
      { value: '4 Services', label: 'Gateway, Auth, RAG & Interview' },
      { value: 'Fail-Closed', label: 'Redis JWT revocation & CSRF' },
      { value: '4 States', label: 'Cold-start readiness probes' },
      { value: 'Live Demo', label: 'Deployed on Vercel' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/talentprep-overview.png',
    palette: { from: '#1a040a', via: '#990d28', to: '#07070a', accent: '#ff3d5a' },
    motif: 'platform',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'jpmorgan-forage',
    title: 'Software Engineering',
    org: 'JP Morgan Chase & Co. (Forage)',
    detail: 'Completed practical backend development, system design, and financial data debugging tasks in the Forage virtual experience (`forage-midas`).',
    laurel: 'Virtual Experience',
    link: 'https://github.com/Kata-rahul15/forage-midas',
  },
  {
    id: 'wipro-java',
    title: 'Java Full Stack',
    org: 'Wipro Certification',
    detail: 'Certified in Java Full Stack engineering, covering Core Java, backend services, relational persistence, and web application development.',
    laurel: 'Certified',
  },
  {
    id: 'aws-prompt',
    title: 'Prompt Engineering',
    org: 'AWS Educate',
    detail: 'Completed AWS Educate — Foundations of Prompt Engineering, reinforcing structured LLM prompting applied in TalentPrep Spring AI workflows.',
    laurel: 'AWS Educate',
  },
  {
    id: 'leetcode-dsa',
    title: 'Java DSA Practice',
    org: 'LeetCode & GitHub DSA',
    detail: 'Consistent problem solving in Data Structures and Algorithms using Java, tracked via LeetCode (`kata-rahul`) and the public `DSA` repository.',
    laurel: 'Problem Solving',
    link: 'https://leetcode.com/u/kata-rahul/',
  },
  {
    id: 'tcs-ion',
    title: 'Young Professional',
    org: 'TCS iON Career Edge',
    detail: 'Completed TCS iON Career Edge – Young Professional covering software engineering readiness, communication, and workplace fundamentals.',
    laurel: 'Career Edge',
  },
];

export type Certification = { issuer: string; name: string; detail: string; link?: string };

export const certifications: Certification[] = [
  {
    issuer: 'AWS Educate',
    name: 'Foundations of Prompt Engineering',
    detail: 'AI prompting foundations',
  },
  {
    issuer: 'JP Morgan Chase & Co.',
    name: 'Software Engineering Virtual Experience (Forage)',
    detail: 'Backend & financial data tasks',
    link: 'https://github.com/Kata-rahul15/forage-midas',
  },
  {
    issuer: 'Wipro',
    name: 'Java Full Stack Certification',
    detail: 'Core Java & full-stack engineering',
  },
  {
    issuer: 'TCS iON',
    name: 'Career Edge – Young Professional',
    detail: 'Professional engineering readiness',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Programming and web development languages',
    skills: [
      { name: 'Java (Core Java, 8+, 17, 21)', mono: 'Jv', note: 'Primary Language' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'Java frameworks and libraries for application development',
    skills: [
      { name: 'Spring Boot', mono: 'Sb' },
      { name: 'Spring MVC', mono: 'Mv' },
      { name: 'Spring Security', mono: 'Ss' },
      { name: 'Spring Data JPA', mono: 'Jp' },
      { name: 'Hibernate ORM', mono: 'Hb' },
      { name: 'Spring AI', mono: 'Ai' },
    ],
  },
  {
    id: 'architecture-security',
    title: 'Architecture & Security',
    subtitle: 'Distributed systems, API architecture, and secure application development',
    skills: [
      { name: 'Microservices Architecture', mono: 'Ms' },
      { name: 'RESTful APIs', mono: 'Ap' },
      { name: 'API Gateway', mono: 'Gw' },
      { name: 'OpenFeign', mono: 'Fg' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'OAuth2', mono: 'Oa' },
      { name: 'JSON', mono: 'Jn' },
      { name: 'HTTP / HTTPS', mono: 'Ht' },
    ],
  },
  {
    id: 'databases-ai',
    title: 'Databases & AI',
    subtitle: 'Data persistence, caching, vector search, and AI integration',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Redis', mono: 'Rd' },
      { name: 'pgvector', mono: 'Pv' },
      { name: 'Retrieval-Augmented Generation (RAG)', mono: 'Rg' },
      { name: 'LLM Integration', mono: 'Lm' },
    ],
  },
  {
    id: 'tools-devops',
    title: 'Tools & DevOps',
    subtitle: 'Development tools, version control, and deployment technologies',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'Maven', mono: 'Ma' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    subtitle: 'Fundamental computer science and Java programming concepts',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', mono: 'Oo' },
      { name: 'Data Structures & Algorithms (DSA)', mono: 'Ds' },
      { name: 'Java Collections', mono: 'Co' },
      { name: 'Exception Handling', mono: 'Ex' },
      { name: 'Multithreading', mono: 'Mt' },
      { name: 'Java Streams', mono: 'St' },
      { name: 'Design Patterns (Singleton, Factory, Builder)', mono: 'Dp' },
      { name: 'Database Management Systems (DBMS)', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Software Development Life Cycle (Agile/Scrum)', mono: 'Sd' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped.
 */
export const skillEvidence: Record<string, string[]> = {
  'Java (Core Java, 8+, 17, 21)': [
    'TalentPrep Microservices',
    'Banking Transaction System',
    'Event-Driven Auth System',
    'Fake News Backend',
    'Wipro Java Full Stack',
  ],
  SQL: ['PostgreSQL & MySQL schemas across Spring Boot projects'],
  JavaScript: ['Fake News Frontend (React)', 'Web application development'],
  HTML: ['Frontend interfaces & Thymeleaf email templates'],
  CSS: ['Tailwind CSS & web application styling'],
  'Spring Boot': ['TalentPrep (Gateway, Auth, RAG, Interview)', 'Banking System', 'Event-Driven Auth', 'Fake News Backend'],
  'Spring MVC': ['REST controller & request validation layers across Spring Boot applications'],
  'Spring Security': ['TalentPrep Auth & Gateway', 'Event-Driven Auth System', 'Fake News Backend'],
  'Spring Data JPA': ['TalentPrep Microservices', 'Banking System', 'Event-Driven Auth', 'Fake News Backend'],
  'Hibernate ORM': ['Entity mapping & JPA persistence across TalentPrep, Banking System, and Auth'],
  'Spring AI': ['TalentPrep Resume-RAG-Service (Career Agent & RAG)', 'TalentPrep Interview-Service'],
  'Microservices Architecture': ['TalentPrep (4 Spring Boot services)', 'Event-Driven Auth multi-module backend'],
  'RESTful APIs': ['TalentPrep', 'Banking Transaction System', 'Event-Driven Auth', 'Fake News Backend'],
  'API Gateway': ['TalentPrep API Gateway (Spring Cloud Gateway WebFlux, routing, CSRF, Redis revocation)'],
  OpenFeign: ['TalentPrep Interview-Service → Resume-RAG-Service internal communication'],
  'JWT Authentication': ['TalentPrep Auth & Gateway (HttpOnly cookies)', 'Event-Driven Auth', 'Fake News Backend'],
  OAuth2: ['TalentPrep Authentication-Service & Event-Driven Auth (Google & GitHub login)'],
  JSON: ['REST API payloads, DTO serialization & builder schemas'],
  'HTTP / HTTPS': ['Stateless REST APIs, cookie security & gateway routing'],
  MySQL: ['Banking Transaction System', 'Event-Driven Auth System'],
  PostgreSQL: ['TalentPrep (Auth, Resume-RAG, Interview)', 'Fake News Backend'],
  Redis: ['TalentPrep (JWT revocation & job search cache)', 'Event-Driven Auth (OTP TTL & blacklist)'],
  pgvector: ['TalentPrep Resume-RAG-Service (768-dim Gemini embeddings & JD matching)'],
  'Retrieval-Augmented Generation (RAG)': ['TalentPrep Resume-RAG-Service (Apache Tika chunking + pgvector retrieval + Q&A)'],
  'LLM Integration': ['TalentPrep Resume-RAG-Service & Interview-Service (Groq LLMs & Gemini embeddings)'],
  Git: ['Version control across all repositories', 'JP Morgan Chase & Co. Forage Virtual Experience'],
  GitHub: ['Public engineering repositories (Kata-rahul15)'],
  Docker: ['Dockerfiles across TalentPrep microservices & FastAPI ML service'],
  Maven: ['Multi-module & microservice builds across all Spring Boot projects'],
  Postman: ['REST API testing across TalentPrep, Banking System, and Auth services'],
  'Object-Oriented Programming (OOP)': ['Service, repository, and domain modeling across Java backends'],
  'Data Structures & Algorithms (DSA)': ['LeetCode Java practice & public DSA repository'],
  'Java Collections': ['Core Java backend data processing & deduplication'],
  'Exception Handling': ['Global @RestControllerAdvice exception handlers across Spring Boot APIs'],
  Multithreading: ['Async interview & resume ingestion background processing'],
  'Java Streams': ['Collection transformations & job listing deduplication'],
  'Design Patterns (Singleton, Factory, Builder)': ['OAuth2UserInfoFactory & layered Spring architecture'],
  'Database Management Systems (DBMS)': ['Relational schemas, indexing & transactional locking in MySQL/PostgreSQL'],
  'Operating Systems': ['B.Tech Computer Science core coursework & concurrency foundations'],
  'Software Development Life Cycle (Agile/Scrum)': ['End-to-end project design, testing & deployment'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Early Foundations',
    period: '2019 – 2022',
    synopsis: 'Schooling and intermediate foundations in Hyderabad before entering Computer Science.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Secondary Schooling',
        description: 'Completed SSC at Balaji High School, Malkajgiri with a 9.5 GPA.',
        tags: ['SSC', 'GPA 9.5', 'Malkajgiri'],
        runtime: '2019 – 2020',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Intermediate Years',
        description: 'Completed Class XII (Intermediate) at Sri Chaitanya Junior College, ECIL with 83%.',
        tags: ['Class XII', '83%', 'ECIL'],
        runtime: '2020 – 2022',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Computer Science & Core Java',
    period: '2022 – 2026',
    synopsis: 'B.Tech in Computer Science & Engineering at Vignana Bharathi Institute of Technology, Ghatkesar (CGPA 7.88).',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineering Degree',
        description: 'Bachelor of Technology in Computer Science & Engineering at VBIT, Ghatkesar — CGPA 7.88.',
        tags: ['B.Tech CSE', 'CGPA 7.88', 'VBIT'],
        runtime: '2022 – 2026',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Java & DSA Discipline',
        description: 'Built strong foundations in Java 17, OOP, Collections, Multithreading, Design Patterns, and LeetCode DSA practice.',
        tags: ['Java 17', 'DSA', 'LeetCode'],
        runtime: 'Ongoing',
        palette: jade,
      },
      {
        code: 'S02 E03',
        title: 'Wipro Java Full Stack',
        description: 'Earned the Java Full Stack Certification from Wipro alongside TCS iON Career Edge.',
        tags: ['Wipro', 'TCS iON', 'Full Stack'],
        runtime: 'Certified',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Backend Systems & Industry Practice',
    period: 'Virtual Experience & Core Builds',
    synopsis: 'Applying ACID transactions, concurrency control, stateless JWT security, and event-driven patterns.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'JP Morgan Forage Simulation',
        description: 'Completed the JP Morgan Chase & Co. Software Engineering Virtual Experience on Forage (`forage-midas`).',
        tags: ['Forage', 'Financial Data', 'Git'],
        runtime: 'Virtual Experience',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'ACID Banking Engine',
        description: 'Built the Banking Transaction Processing System with PESSIMISTIC_WRITE locks, sorted lock order, and post-commit Kafka events.',
        tags: ['Spring Boot', 'MySQL', 'Kafka'],
        runtime: 'banking-transaction-system',
        palette: jade,
      },
      {
        code: 'S03 E03',
        title: 'Polyglot Fake News Verification',
        description: 'Connected a JWT-secured Spring Boot backend with a FastAPI DistilBERT/IndicBERT/MarianMT service and React client.',
        tags: ['Spring Security', 'FastAPI', 'Transformers'],
        runtime: 'Live on Vercel',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'The TalentPrep Platform',
    period: '2026',
    synopsis: 'Four Spring Boot microservices and a React 19 client uniting auth, RAG resume intelligence, job discovery, and real-time AI interviews.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Gateway & Event-Driven Auth',
        description: 'Reactive Spring Cloud Gateway + Authentication-Service with HS256 JWT cookies, Redis revocation, CSRF, and Google/GitHub OAuth2.',
        tags: ['Spring Cloud Gateway', 'Redis', 'OAuth2'],
        runtime: 'Ports 8080 / 8081',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'Resume Intelligence & Job Discovery',
        description: 'Resume-RAG-Service combining Apache Tika, Groq LLMs, 768-dim Gemini pgvector embeddings, 5-tool Career Agent, and cached SerpApi jobs.',
        tags: ['Spring AI', 'pgvector', 'SerpApi'],
        runtime: 'Port 8082',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'Real-Time AI Interview Studio',
        description: 'Interview-Service with STOMP WebSockets, durable async evaluation workers, Web Speech API voice, and Monaco + OnlineCompiler coding rounds.',
        tags: ['STOMP WS', 'Monaco', 'OpenFeign'],
        runtime: 'Port 8083',
        palette: violet,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Targeting Java Backend, Spring Boot, and Distributed Systems engineering roles.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Production Backend Engineering',
        description: 'Deepening expertise in distributed microservices patterns, high-throughput Java concurrency, Redis caching, and production Spring AI.',
        tags: ['Java Backend', 'Distributed Systems', 'Spring AI'],
        runtime: 'Open to roles',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette; projectId?: string };

export const topPicks: TopPick[] = [
  { label: 'Flagship Platform', title: 'TalentPrep', detail: '4 Spring Boot microservices + React 19 on Vercel', palette: crimson, projectId: 'talentprep-platform' },
  { label: 'AI & Vector RAG', title: 'Resume Intelligence', detail: 'Apache Tika • Gemini pgvector • 5-tool Career Agent', palette: amber, projectId: 'ai-resume-intelligence' },
  { label: 'Real-Time AI', title: 'AI Interviewer', detail: 'STOMP WebSockets • Async workers • Monaco coding', palette: violet, projectId: 'ai-interview-studio' },
  { label: 'Concurrency Control', title: 'Banking Engine', detail: 'PESSIMISTIC_WRITE • Deadlock-safe lock ordering', palette: jade, projectId: 'banking-transaction-system' },
  { label: 'Identity & Security', title: 'Event-Driven Auth', detail: 'JWT HttpOnly cookies • OAuth2 • Redis & Kafka', palette: ocean, projectId: 'event-driven-auth' },
  { label: 'Polyglot ML + Java', title: 'Fake News Detector', detail: 'Spring Boot + FastAPI (DistilBERT & IndicBERT)', palette: crimson, projectId: 'fake-news-detection' },
  { label: 'Job Search + Cache', title: 'AI Job Discovery', detail: 'Target-role SerpApi search • Redis cache-aside', palette: ocean, projectId: 'ai-job-discovery' },
  { label: 'Primary Language', title: 'Java 17', detail: 'Spring Boot 3/4 • Spring Security • Spring AI 2.0', palette: amber },
  { label: 'Virtual Experience', title: 'JP Morgan Forage', detail: 'Software Engineering Virtual Experience (forage-midas)', palette: jade },
  { label: 'Credentials', title: '4 Certifications', detail: 'Wipro Java • AWS Prompt Eng. • Forage • TCS iON', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic highlight reel. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Identity',
    title: 'Java Backend Engineer',
    lines: ['Rahul Kata · Hyderabad, India', 'B.Tech CSE (2022 – 2026) · VBIT Ghatkesar · CGPA 7.88'],
    chips: ['Java 17', 'Spring Boot', 'Microservices'],
  },
  {
    kicker: 'Core Stack',
    title: 'Built for Resilience',
    lines: ['Spring Security · JWT & OAuth2 · Spring Cloud Gateway', 'Apache Kafka · Redis · PostgreSQL + pgvector · MySQL'],
    chips: ['Spring AI 2.0', 'Kafka', 'Redis', 'pgvector', 'Docker'],
  },
  {
    kicker: 'Flagship Platform',
    title: 'TalentPrep',
    lines: [
      'AI Resume Intelligence & 5-Tool RAG Career Agent',
      'Real-Time AI Interview Studio over STOMP WebSockets & Monaco',
      'AI Job Discovery + Gateway Security & Cold-Start Readiness',
    ],
  },
  {
    kicker: 'Standalone Systems',
    title: 'Backend Depth',
    lines: [
      'Banking Transaction Engine — PESSIMISTIC_WRITE & post-commit Kafka',
      'Event-Driven Authentication — Multi-module JWT, OAuth2 & Redis',
      'Fake News Detection — Spring Boot + FastAPI (DistilBERT & IndicBERT)',
    ],
  },
  {
    kicker: 'Credentials',
    title: 'Verified Foundations',
    lines: [
      'JP Morgan Chase & Co. — Software Engineering Virtual Experience (Forage)',
      'Wipro Java Full Stack · AWS Educate Prompt Engineering · TCS iON',
    ],
  },
  {
    kicker: 'Current Mission',
    title: 'Open to Backend Roles',
    lines: ['Java Backend Developer · Spring Boot Engineer · Distributed Systems'],
  },
];

export type ProfileId = 'rahul' | 'recruiter' | 'developer' | 'architect';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
    {
      id: 'rahul',
      name: 'Rahul',
      blurb: 'The full series, in order',
      color: '#e5132b',
      order: ['about', 'originals', 'journey', 'picks', 'skills', 'moments', 'story'],
    },
    {
      id: 'recruiter',
      name: 'Recruiter',
      blurb: 'Resume, skills & originals first',
      color: '#4cc9ff',
      order: ['story', 'originals', 'skills', 'moments', 'about', 'journey', 'picks'],
    },
    {
      id: 'developer',
      name: 'Developer',
      blurb: 'Projects, stack & GitHub first',
      color: '#46e3a8',
      order: ['originals', 'skills', 'picks', 'journey', 'moments', 'about', 'story'],
    },
    {
      id: 'architect',
      name: 'Architect',
      blurb: 'System arcs, TalentPrep & depth first',
      color: '#ffb547',
      order: ['originals', 'journey', 'skills', 'about', 'picks', 'moments', 'story'],
    },
  ];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & focus', palette: violet },
  originals: { nav: 'Originals', card: 'Engineering Originals', meta: `${projects.length} Projects • GitHub & Live`, palette: crimson },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 Engineering Highlights', palette: jade },
  skills: { nav: 'Skills', card: 'Skill Universe', meta: `${skillCategories.length} Categories • Cross-referenced`, palette: ocean },
  moments: { nav: 'Credentials', card: 'Credentials', meta: `${certifications.length} Certs • Forage Experience`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download PDF', palette: violet },
};
