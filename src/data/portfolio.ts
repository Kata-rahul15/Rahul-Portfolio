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
export type ProjectScreen = { src: string; label: string; caption?: string };
export type PlanTier = {
  plan: string;
  code: string;
  priceInr: string;
  resumeLimit: number;
  interviewLimit: number;
  agentMessages: number;
  jobMatches: number;
};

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
  planTiers?: PlanTier[];
  github: string;
  additionalRepos?: RepoLink[];
  liveDemo?: string;
  previewImage?: string;
  gallery?: ProjectScreen[];
  palette: Palette;
  motif: 'rag' | 'interview' | 'auth' | 'jobs' | 'billing' | 'ledger' | 'verify' | 'platform';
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
      'Asynchronous resume parsing, ATS optimization, target-role recommendations, Gemini pgvector RAG chat, 5-tool AI Career Agent, and multi-template Resume Builder.',
    detailedDescription:
      'Engineered as the Resume-RAG-Service microservice inside TalentPrep, converting uploaded PDF, DOC, and DOCX resumes into structured career profiles, ATS diagnostics, 768-dimensional semantic vector stores, weighted job-compatibility evaluations, and versioned builder documents.',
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
      'Receives requests through Spring Cloud Gateway with trusted identity headers (`X-User-Id`, `X-User-Email`), enforcing per-user ownership and atomic monthly `RESUME_UPLOAD` quota reservation with Payment-Service.',
      'Asynchronous pipeline stores files in Supabase Storage (or local storage), normalizes text via Apache Tika 2.9.2, extracts structured JSON profiles, ATS feedback & up to 2 target roles via Groq LLM (`openai/gpt-oss-120b`), and indexes 768-dim Gemini embeddings (`gemini-embedding-001`) in PostgreSQL pgvector.',
      'Spring AI Career Agent (`qwen/qwen3.8-27b`) orchestrates 5 bounded server-side tools with PostgreSQL conversation memory, prompt-injection isolation, and post-commit `AiCostCalculationService` metering to `resume_ai_usage_outbox`.',
    ],
    build: [
      'Built asynchronous PDF/DOC/DOCX ingestion (up to 10 MB) with Apache Tika extraction and persisted AI analysis so repeated dashboard visits skip redundant LLM calls.',
      'Implemented overlapping chunking and pgvector similarity search using Google Gemini embeddings (768 dimensions) for grounded resume Q&A and evidence retrieval.',
      'Developed the 5-tool AI Career Agent (`getResumeProfile`, `searchResumeEvidence`, `searchJobs`, `findJobsForMe`, `getJobDetails`) with per-request deduplication and untrusted resume-text guards.',
      'Added weighted Resume-to-JD compatibility matching (60% required skills, 20% preferred skills, 20% responsibilities) and a 6-template Visual Resume Builder with version snapshots, restore, and PDF export.',
    ],
    features: [
      'Async PDF/DOC/DOCX upload (up to 10 MB) & Apache Tika text normalization',
      'Structured profile extraction, ATS scoring & up to 2 target-role recommendations',
      'PostgreSQL pgvector semantic search & resume-grounded RAG chat',
      '5-tool AI Career Agent with persisted conversation memory',
      '6-template Visual Resume Builder (`Classic` to `Technical`) with version restore',
    ],
    challenges: [
      {
        problem: 'Preventing slow upload responses while running Tika extraction, LLM analysis, and vector embedding.',
        solution: 'Executed the ingestion pipeline asynchronously after persisting metadata, allowing status polling via `/api/resumes/{id}`.',
      },
      {
        problem: 'Protecting the tool-calling AI Career Agent from prompt injection embedded in uploaded resumes.',
        solution: 'Treated resume text as untrusted input, bounded server-side tool execution, and deduplicated evidence queries per request.',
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
    gallery: [
      {
        src: '/assets/projects/resume-analysis.png',
        label: 'Resume Analysis & ATS',
        caption: 'Structured profile extraction, ATS scoring, diagnostic suggestions, and target-role derivation.',
      },
      {
        src: '/assets/projects/resume-builder.png',
        label: 'Visual Resume Builder',
        caption: 'Section-based live editor with 6 templates, undo/redo history, version snapshots, and PDF export.',
      },
      {
        src: '/assets/projects/career-agent.png',
        label: 'AI Career Agent',
        caption: 'Tool-calling Spring AI assistant grounded in semantic resume evidence and PostgreSQL memory.',
      },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'rag',
  },
  {
    id: 'ai-interview-studio',
    title: 'AI Interviewer & Interview Simulation System',
    category: 'Real-Time AI & WebSocket',
    year: '2026',
    genre: 'WebSocket/STOMP • Monaco Editor • Async AI',
    parentPlatform: 'Module of TalentPrep (Interview-Service)',
    featured: true,
    logline:
      'Adaptive multi-round AI interview simulator combining STOMP-over-WebSocket orchestration, durable async grading workers, Monaco coding rounds, OnlineCompiler.io execution, and Web Speech voice capabilities.',
    detailedDescription:
      'Built as the real-time Interview-Service microservice inside TalentPrep, managing server-controlled session lifecycles, authenticated OpenFeign resume context snapshots, durable async answer evaluation workers, deterministic multi-language coding execution, and metered AI token accounting.',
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
      'Hybrid control plane: REST endpoints manage setup, coding runs, and reports while STOMP over WebSocket (`/ws/interviews`) exchanges commands (`/app/interviews/{sessionId}/commands`) and per-user events (`/user/queue/interviews/events`) with JWT expiration enforcement and `/current-state` recovery.',
      'Durable asynchronous answer pipeline persists submissions and returns `202 Accepted` before Answer Evaluation, Follow-Up Decision/Generation, and Next-Question Preparation workers execute under canonical entity-lock ordering and post-commit STOMP publishing.',
      'Authenticated OpenFeign client pulls candidate profile context from `Resume-RAG-Service`, while `InterviewAiUsageCaptureAdvisor` and `AiCostCalculationService` meter every LLM step and deliver cost batches to Payment-Service.',
    ],
    build: [
      'Engineered multi-round interviews (Technical, Coding, Project, System Design, Behavioral) across Easy, Medium, Hard, and Mixed adaptive difficulty with duration policies, session expiration jobs, and idempotency keys.',
      'Built background evaluation workers and recovery sweeps (up to 3 retries) so LLM evaluation and follow-up generation never stall live interview turns.',
      'Integrated React Monaco Editor and OnlineCompiler.io across 6 runtimes (Java OpenJDK 25, Python 3.14, C++ GCC 15, JavaScript Node 24, TypeScript Deno, C GCC 15) with server-masked hidden test cases.',
      'Implemented browser-side Web Speech API speech-to-text recognition and text-to-speech synthesis with manual text fallback, full transcripts, category scores, and performance reports.',
    ],
    features: [
      '5 interview categories (Technical, Coding, Project, System Design, Behavioral)',
      'STOMP-over-WebSocket live events with JWT expiry & `/current-state` reconnect sync',
      'Durable async evaluation, follow-up decisions & pre-generated next questions',
      'Monaco Editor coding workspace & OnlineCompiler.io hidden-test grading',
      'Browser Web Speech API voice interaction, transcripts & structured reports',
    ],
    challenges: [
      {
        problem: 'Keeping interview state consistent when AI evaluation, follow-up checks, and next-question prep run concurrently.',
        solution: 'Introduced a Question Flow Coordinator with database locking, canonical entity-lock ordering, and post-commit STOMP event publication.',
      },
      {
        problem: 'Preventing LLM grading bias on programming challenges.',
        solution: 'Evaluated submissions deterministically via OnlineCompiler.io execution against visible sample tests and server-masked hidden test cases.',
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
    gallery: [
      {
        src: '/assets/projects/interview-studio.png',
        label: 'AI Interview Studio',
        caption: 'Multi-round adaptive interview simulator with WebSocket events, voice interaction, and Monaco coding rounds.',
      },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'interview',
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
      'Distinct career discovery module pairing Google Jobs search via SerpApi with search filters, resume-derived target-role discovery, Redis cache-aside optimization, and Resume-RAG compatibility matching.',
    detailedDescription:
      'Maintained as an independent portfolio capability implemented inside TalentPrep’s Resume-RAG-Service. Complements Resume Intelligence by turning extracted target roles into live Google Jobs queries via SerpApi while optimizing external API quota and latency with Redis caching and deduplication.',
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
      'Exposed behind Spring Cloud Gateway under `/api/resumes/jobs/*` and `/api/job-descriptions/*` inside `Resume-RAG-Service`, keeping search endpoints separate from ingestion pipelines.',
      'Uses Redis cache-aside storage (30-minute default TTL) for query responses and job detail lookups, executing broader fallback queries automatically when strict filters return zero listings.',
      'Feeds discovered opportunities directly into saved job descriptions for asynchronous pgvector Resume-to-JD compatibility matching and AI Career Agent tools (`searchJobs`, `findJobsForMe`, `getJobDetails`).',
    ],
    build: [
      'Built manual Google Jobs search (`/api/resumes/jobs/search`) supporting role, location, experience-oriented queries, and recency filters backed by SerpApi.',
      'Implemented "AI Find Jobs for Me" (`/api/resumes/jobs/for-me`) to query up to two resume-derived target roles independently, merge listings, and strip duplicates across searches.',
      'Added Redis cache-aside retrieval for search responses and individual job detail payloads (`/api/resumes/jobs/{jobId}`) to avoid redundant external API calls.',
      'Connected discovered listings to saved JD management (`/api/job-descriptions/**`) and background semantic matching inside Resume-RAG-Service.',
    ],
    features: [
      'Google Jobs live search via SerpApi with role, location & recency filters',
      'AI Find Jobs for Me driven by resume-derived target roles',
      'Multi-role merge, deduplication & broader-query fallback on empty results',
      'Redis cache-aside optimization (30m TTL) for searches & job details',
      'Seamless handoff to pgvector JD matching & AI Career Agent tools',
    ],
    challenges: [
      {
        problem: 'Minimizing external SerpApi quota consumption and latency for repeated job searches.',
        solution: 'Added Redis cache-aside storage with configurable TTLs for both search results and individual job details.',
      },
      {
        problem: 'Avoiding duplicate listings when querying multiple target roles derived from one resume.',
        solution: 'Executed independent per-role queries and merged results through a deduplication pass before returning listings.',
      },
    ],
    highlights: [
      { value: 'SerpApi', label: 'Google Jobs integration' },
      { value: '30m TTL', label: 'Redis cache-aside layer' },
      { value: '2 Roles', label: 'Resume-derived discovery' },
      { value: '3 Tools', label: 'Agent search & JD lookup' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/job-discovery.png',
    gallery: [
      {
        src: '/assets/projects/job-discovery.png',
        label: 'Job Discovery Workspace',
        caption: 'SerpApi Google Jobs search, filters, resume-derived role matches, and Redis-cached details.',
      },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'jobs',
  },
  {
    id: 'payment-subscription-system',
    title: 'Payment & Subscription Management System',
    category: 'Billing, Quotas & FinOps',
    year: '2026',
    genre: 'Razorpay • Strategy/Factory/Adapter • Flyway • AI Cost Ledger',
    parentPlatform: 'Module of TalentPrep (Payment-Service)',
    featured: true,
    logline:
      'Backend billing, subscription, quota-reservation, and AI token-cost accounting service built with Java 17, Spring Boot 4.1, PostgreSQL, Flyway, Razorpay Orders/Webhooks, and lease-locked background workers.',
    detailedDescription:
      'A dedicated microservice (`Payment-Service`, port 8084) governing subscription purchases, Razorpay order verification & webhook processing, atomic monthly feature quotas, itemized AI token-cost accounting (`ai_cost_ledger`), outbox synchronization with Authentication-Service, and administrative billing operations. V1 implements Razorpay exclusively via extensible provider abstractions (Stripe is explicitly deferred in V1).',
    stack: [
      'Java 17',
      'Spring Boot 4.1',
      'Spring Data JPA',
      'PostgreSQL',
      'Flyway (V1–V6)',
      'Razorpay API',
      'Spring RestClient',
      'Spring Scheduling',
      'Gateway & Internal Auth Filters',
      'Docker (AppCDS)',
    ],
    architecture: [
      'Implements Provider Strategy (`PaymentProviderStrategy`), Factory (`PaymentProviderFactory` using `EnumMap` resolution and explicitly rejecting Stripe in V1), and Adapter (`RazorpayPaymentStrategy` + `RazorpayGatewayClient` + `RazorpaySignatureVerifier`), keeping non-prod `DummyPaymentStrategy` isolated under `local`/`test` profiles.',
      'Payment lifecycle enforces `Idempotency-Key` + deterministic receipt (`tp_...`) claiming in PostgreSQL under per-(user, key) striped locks + `FOR UPDATE`, reconciles uncertain Razorpay timeouts by receipt lookup before re-ordering, and validates `HMAC-SHA256` signatures for both checkout verification and raw-body webhooks (`UNIQUE(provider, provider_event_id)` + lease locks).',
      'Separates synchronous quota checks (`FOR UPDATE` rows advancing `RESERVED` -> `CONSUMED` | `RELEASED` across `FREE`, `PRO`, `PRO_PLUS`) from durable asynchronous workers (`BillingScheduledJobs` & `UsageJobSchedulingService`) that aggregate AI cost batches from Resume-RAG and Interview services into `ai_cost_ledger` and sync entitlements/usage via outbox pushes to Authentication-Service.',
    ],
    build: [
      'Implemented Razorpay Orders creation, checkout `HMAC-SHA256` signature & capture verification, dismissal handling (`/cancel`), manual reconciliation (`/reconcile`), and admin refunds (`POST /api/payments/refunds`) with full-refund subscription revocation.',
      'Built raw-body `X-Razorpay-Signature` webhook verification handling `payment.authorized`, `payment.captured`, `order.paid`, `payment.failed`, `refund.created`, `refund.processed`, and `refund.failed` with exponential backoff (`RETRY_SCHEDULED` -> `FAILED`), lease recovery, and manual admin replay.',
      'Engineered 30-day fixed-term subscription lifecycle (`ACTIVE`, `EXPIRED`, `REVOKED`, `CANCELLED`), atomic `FOR UPDATE` monthly quota reservations preventing concurrent over-consumption (`429 QUOTA_EXCEEDED`), and Flyway migrations (`V1`–`V6`) under the PostgreSQL `payment` schema.',
      'Built `UsageJobSchedulingService` and `BillingScheduledJobs` (9 scheduled workers + `ApplicationReadyEvent` startup recovery under PostgreSQL lease locks) for AI usage batch scheduling, `ai_cost_ledger` posting, daily cost aggregates, outbox syncs, and `/api/admin/billing/**` management & CSV export.',
    ],
    features: [
      'Razorpay checkout orders, HMAC verification, reconciliation & full refunds (V1 uses Razorpay only)',
      'Strategy, Factory & Adapter gateway abstraction separating provider logic from core billing',
      'Raw-body HMAC webhook deduplication, lease locking, backoff retries & manual replay',
      '30-day subscriptions (Free 3/3, Pro 10/10, Pro Plus 50/50) with atomic `FOR UPDATE` quota locks',
      'AI token-cost ledger (`BigDecimal`), 5-category usage analytics & PostgreSQL lease-locked scheduled jobs',
    ],
    challenges: [
      {
        problem: 'Preventing double charges on client retries and uncertain Razorpay network timeouts.',
        solution: 'Claimed `(user_id, idempotency_key)` + deterministic receipt first in PostgreSQL under striped + `FOR UPDATE` locks and queried Razorpay by receipt before issuing any new provider order.',
      },
      {
        problem: 'Preventing duplicate subscription activation when `/verify`, `payment.captured`, and `order.paid` arrive concurrently.',
        solution: 'Enforced `UNIQUE(provider, provider_event_id)` lease locks on webhooks, `UNIQUE(payment_order_id)` on subscriptions, and deterministic outbox IDs (`sub-act-<orderId>`).',
      },
    ],
    highlights: [
      { value: 'Razorpay', label: 'Strategy, Factory & Adapter V1' },
      { value: '9 Jobs', label: 'PostgreSQL lease-locked workers' },
      { value: 'V1 – V6', label: 'Flyway PostgreSQL schema' },
      { value: 'FOR UPDATE', label: 'Idempotent orders & quotas' },
    ],
    planTiers: [
      { plan: 'Free', code: 'FREE', priceInr: '₹0', resumeLimit: 3, interviewLimit: 3, agentMessages: 30, jobMatches: 10 },
      { plan: 'Pro', code: 'PRO', priceInr: '₹499', resumeLimit: 10, interviewLimit: 10, agentMessages: 200, jobMatches: 50 },
      { plan: 'Pro Plus', code: 'PRO_PLUS', priceInr: '₹999', resumeLimit: 50, interviewLimit: 50, agentMessages: 1000, jobMatches: 200 },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/billing-plans.png',
    gallery: [
      {
        src: '/assets/projects/billing-plans.png',
        label: 'Subscription Plans',
        caption: '30-day fixed-term Free (3/3), Pro (10/10), and Pro Plus (50/50) subscription tiers and feature quotas.',
      },
      {
        src: '/assets/projects/razorpay-testmode.png',
        label: 'Razorpay Checkout Flow',
        caption: 'Idempotent order creation and Razorpay Test Mode checkout verification workflow.',
      },
      {
        src: '/assets/projects/user-ai-usage.png',
        label: 'AI Usage & Cost Accounting',
        caption: 'Monthly quota balances, 5-category AI spend breakdown (USD/INR), daily trends, and itemized ledger history.',
      },
      {
        src: '/assets/projects/Admin-Platform-overview.png',
        label: 'Admin Billing Overview',
        caption: 'ROLE_ADMIN operational view separating live net revenue from test-mode volume, webhooks, and scheduled jobs.',
      },
      {
        src: '/assets/projects/Admin-Platform-Analysis.png',
        label: 'Admin Platform Analytics',
        caption: 'Cross-service revenue trends, subscription conversions, AI spend reports, and Resume/Interview activity.',
      },
      {
        src: '/assets/projects/Admin-plan-Settings.png',
        label: 'Plan & Platform Controls',
        caption: 'Live plan quota/pricing editor (`PUT /api/admin/billing/plans/{planCode}`) and platform toggles with audit logging.',
      },
    ],
    palette: { from: '#051a12', via: '#0b5c42', to: '#060a09', accent: '#36d399' },
    motif: 'billing',
  },
  {
    id: 'event-driven-auth',
    title: 'Event-Driven Authentication System',
    category: 'Security & Distributed Auth',
    year: '2026',
    genre: 'Spring Security • JWT • OAuth2 • Kafka • Redis',
    parentPlatform: 'Multi-Module Backend & TalentPrep Auth Core',
    featured: true,
    logline:
      'Distributed authentication architecture pairing Spring Security, stateless HS256 JWT cookies, rotating refresh tokens, Google/GitHub OAuth2, Redis revocation, and Kafka-decoupled transactional email delivery.',
    detailedDescription:
      'Engineered across `Event-Driven-Authentication_System` (`auth-service`, `email-service`, `common-events`) with Dockerized Apache Kafka + Zookeeper for asynchronous OTP, welcome, and password-reset events, and evolved in TalentPrep’s `Authentication-Service` behind Spring Cloud Gateway with fail-closed Redis blacklisting, admin RBAC, and Payment-Service usage/entitlement sync.',
    stack: [
      'Java 17',
      'Spring Boot 4.0.3',
      'Spring Security',
      'JWT (JJWT)',
      'OAuth2 (Google & GitHub)',
      'Apache Kafka',
      'Redis',
      'MySQL / PostgreSQL',
      'Spring Data JPA',
      'Thymeleaf',
      'Docker Compose',
      'Maven Multi-Module',
    ],
    architecture: [
      'Multi-module Maven setup (`Event-Driven-Authentication_System`) separates `auth-service`, `email-service`, and `common-events`, using Docker Compose (`confluentinc/cp-kafka` + `cp-zookeeper`) so authentication requests never block on SMTP mail delivery.',
      'Inside `auth-service`, `ProfileService` publishes typed records (`OTPEmailEvent`, `WelcomeEvent`, `PasswordResetEvent`) via `EmailProducerService` (`KafkaTemplate`) to `otp-email-topic`, `welcome-email-topic`, and `password-reset-topic`, while `EmailEventConsumer` (`@KafkaListener`) in `email-service` renders Thymeleaf HTML templates (`verify-otp`, `welcome`, `reset-password`).',
      'Stateless security validates HS256 JWT access tokens (15m) from `HttpOnly` cookies alongside 7-day rotating refresh tokens, Redis 6-digit OTP TTLs & access-token blacklisting; in TalentPrep’s evolved `Authentication-Service`, it integrates behind Spring Cloud Gateway (`blacklist:{token}`, `user:blocked:{id}`, double-submit CSRF) and syncs entitlements & AI usage with `Payment-Service`.',
    ],
    build: [
      'Built async Kafka event producers (`EmailProducerService`) and consumer listeners (`EmailEventConsumer`) sharing versioned DTOs and topic constants via `common-events`.',
      'Implemented registration, 6-digit Redis OTP verification, forgot/reset password, and logout blacklisting with BCrypt password hashing and 15m/7d rotating token cookies.',
      'Configured Spring Security OAuth2 Client for Google and GitHub login with custom handlers and primary verified-email resolution (`GithubEmail`) for private GitHub profiles.',
      'Extended the identity service in TalentPrep with PostgreSQL persistence, admin RBAC endpoints (`ROLE_USER`, `ROLE_ADMIN`), session revocation keys in Redis, and idempotent internal sync endpoints (`/api/auth/internal/**`) for Payment-Service.',
    ],
    features: [
      'Apache Kafka producer/consumer decoupling OTP, welcome & reset emails across services',
      'HS256 JWT access tokens (15m) & rotating refresh tokens (7d) in HttpOnly cookies',
      'Google & GitHub OAuth2 login with verified-email lookup & custom handlers',
      'Redis OTP expiration caching, token blacklisting & user restriction keys',
      'Multi-module Maven contract (`auth-service`, `email-service`, `common-events`) + RBAC',
    ],
    challenges: [
      {
        problem: 'Allowing immediate logout and admin session revocation despite stateless JWT access tokens.',
        solution: 'Combined short-lived 15-minute access tokens with Redis token blacklisting (`blacklist:{token}` / `user:revoked_after:{id}`) and database-backed refresh-token rotation.',
      },
      {
        problem: 'Keeping signup, OTP resend, and password-reset endpoints fast even when external SMTP/mail providers are slow.',
        solution: 'Published typed notification events via `KafkaTemplate` to `otp-email-topic`, `welcome-email-topic`, and `password-reset-topic` for asynchronous consumption by `email-service`.',
      },
    ],
    highlights: [
      { value: '3 Topics', label: 'OTP, Welcome & Reset Kafka flows' },
      { value: '15m / 7d', label: 'JWT & rotating refresh TTL' },
      { value: 'OAuth2', label: 'Google & GitHub social login' },
      { value: 'Redis', label: 'OTP TTL & token revocation' },
    ],
    github: 'https://github.com/Kata-rahul15/Event-Driven-Authentication_System',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'auth',
  },
  {
    id: 'banking-transaction-system',
    title: 'Banking Management System',
    category: 'Financial & Concurrency Control',
    year: '2026',
    genre: 'ACID • Pessimistic Locking • Apache Kafka',
    parentPlatform: 'Standalone Backend Repository',
    featured: true,
    logline:
      'ACID-compliant Spring Boot banking engine using PESSIMISTIC_WRITE locks, deterministic lock ordering for deadlock prevention, BigDecimal precision, and post-commit Kafka events.',
    detailedDescription:
      'A high-integrity financial transaction backend engineered in Java 17 and Spring Boot 3.1.5 to guarantee balance consistency and zero lost updates under concurrent deposits, withdrawals, and inter-account transfers.',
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
      'Uses `@Lock(LockModeType.PESSIMISTIC_WRITE)` (`findByIdForUpdate`) and sorts account IDs deterministically prior to locking during transfers to eliminate circular-wait deadlocks.',
      'Registers `TransactionSynchronizationManager` callbacks so optional Kafka transaction audit events publish strictly after database commit.',
    ],
    build: [
      'Implemented REST APIs for account creation, lookup, deposits, withdrawals, transfers, and transaction audit history (`DEPOSIT`, `WITHDRAW`, `TRANSFER`) with Swagger/OpenAPI docs.',
      'Prevented lost updates and negative balances using `@Transactional` rollback semantics, `PESSIMISTIC_WRITE` row locks, and precision-safe `BigDecimal` arithmetic.',
      'Eliminated circular-wait deadlocks on concurrent bidirectional transfers (A->B and B->A) by acquiring database locks in ascending account-ID order.',
      'Added global exception handling (`AccountNotFoundException`, `InsufficientBalanceException`) and unit tests with JUnit 5 and Mockito.',
    ],
    features: [
      'Account lifecycle management & audit history (`DEPOSIT`, `WITHDRAW`, `TRANSFER`)',
      '`PESSIMISTIC_WRITE` row-level locking for concurrency safety',
      'Deterministic ascending account-ID lock ordering for deadlock prevention',
      'Post-commit Apache Kafka audit publishing via `TransactionSynchronizationManager`',
      'Precision-safe `BigDecimal` ledger balances & OpenAPI/Swagger UI',
    ],
    challenges: [
      {
        problem: 'Concurrent bidirectional transfers (A→B and B→A) causing database deadlocks under pessimistic locking.',
        solution: 'Sorted account IDs deterministically before acquiring `PESSIMISTIC_WRITE` locks so competing threads lock rows in the same global order.',
      },
      {
        problem: 'Preventing ghost Kafka events if a database transaction rolls back after service logic executes.',
        solution: 'Deferred Kafka event emission via `TransactionSynchronizationManager` until `afterCommit`.',
      },
    ],
    highlights: [
      { value: 'ACID', label: '@Transactional rollback safety' },
      { value: 'PESSIMISTIC', label: 'Sorted-order row locking' },
      { value: 'After-Commit', label: 'Kafka audit publishing' },
      { value: 'JUnit 5', label: 'Verified with Mockito tests' },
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
    title: 'TalentPrep – Complete AI Career Platform',
    category: 'Complete Microservices Platform',
    year: '2026',
    genre: 'API Gateway • 4 Domain Services • Billing & AI Governance',
    parentPlatform: 'Complete Ecosystem integrating Projects 1–4 + Auth Gateway',
    featured: true,
    logline:
      'Full-stack AI career platform uniting API Gateway, Authentication, Resume-RAG (plus Job Discovery), Interview, Payment & AI Usage Accounting microservices behind a single React 19 application.',
    detailedDescription:
      'While the first four entries in this showcase highlight individual capabilities and services, TalentPrep represents the complete integrated architecture: six core components — React 19 Frontend, reactive Spring Cloud Gateway (:8080), Authentication-Service (:8081), Resume-RAG-Service (:8082), Interview-Service (:8083), and Payment-Service (:8084) — collaborating across isolated PostgreSQL databases and Redis to deliver AI career preparation, subscription billing, AI token-cost governance, and ROLE_ADMIN platform operations.',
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
      'Flyway',
      'Redis',
      'Razorpay API',
      'Docker',
      'React 19',
      'TypeScript',
    ],
    architecture: [
      'Single public perimeter: React 19 client sends all REST and STOMP-over-WebSocket traffic exclusively through API Gateway (:8080), which enforces double-submit CSRF (`X-XSRF-TOKEN`), fail-closed Redis JWT revocation & user restriction checks (`blacklist:{token}`, `user:blocked:{id}`), admin pre-evaluation (`/api/admin/**`), and trusted identity header injection while blocking `/internal/**` routes externally.',
      'Cross-service orchestration: `Interview-Service` retrieves resume context from `Resume-RAG-Service` via OpenFeign; both AI services reserve/consume monthly quotas and post `BigDecimal` AI token usage batches (`AiCostCalculationService` -> `POST /internal/payments/usage/batch`) to `Payment-Service` using constant-time `X-Internal-Service-Token` verification.',
      'Closed-loop billing & governance: `Payment-Service` synchronizes subscription entitlements (`/api/auth/internal/entitlements/sync`) and user AI usage deltas (`/api/auth/internal/usage/sync`) to `Authentication-Service` via outbox workers, queries internal activity summaries across services for `ROLE_ADMIN` analytics, and shares cold-start wake-up monitoring (`/api/system/wakeup`) through the API Gateway.',
    ],
    build: [
      'Unified 5 Spring Boot services (`api-gateway`, `Authentication-Service`, `Resume-RAG-Service`, `interview-service`, `Payment-Service`) with isolated PostgreSQL databases (`talentprep_auth`, `talentprep_resumes` + `pgvector`, `talentprep_interviews`, `talentprep_payments`) and shared Redis caching/revocation.',
      'Established end-to-end AI cost & quota accountability: service-side `AiUsageCaptureAdvisor` / `MeteredEmbeddingModel` + `AiCostCalculationService` flow into `Payment-Service` `usage_batches`, `ai_cost_ledger`, and admin revenue vs. AI spend dashboards.',
      'Built the dedicated `ROLE_ADMIN` control plane across Gateway, Auth, and Payment services for RBAC promotion/restriction, Razorpay refunds, subscription grants/revocations, plan limit updates, webhook replay, and manual job triggers.',
      'Added asynchronous cold-start readiness orchestration (`/api/system/wakeup` & `/status`) across all four downstream services (`NOT_STARTED`, `WAKING`, `READY`, `UNAVAILABLE`) with multi-stage Docker deployments.',
    ],
    features: [
      '6-component architecture: React 19 UI + Gateway + Auth, Resume-RAG, Interview & Payment services',
      'End-to-end candidate workflow: Resume AI, Job Discovery, Voice/Monaco Interviews & Checkout',
      'Cross-service quota enforcement (`FOR UPDATE`) & metered AI token/cost ledger accounting',
      'Dedicated ROLE_ADMIN control console: RBAC, refunds, analytics, plan quotas & live service health',
      'Fail-closed Redis JWT perimeter, double-submit CSRF & asynchronous cold-start wake-up probes',
    ],
    challenges: [
      {
        problem: 'Coordinating multi-service cold starts, identity propagation, and internal service trust without exposing private endpoints.',
        solution: 'Routed all browser/webhook ingress through API Gateway (stripping untrusted headers and running exponential-backoff wake-up probes) while locking down `/internal/**` routes with `X-Internal-Service-Token`.',
      },
      {
        problem: 'Maintaining accurate AI cost accounting and subscription quotas across separate databases without coupling AI services to billing schemas.',
        solution: 'Separated local cost calculation (`AiCostCalculationService` + local outboxes) from idempotent batch ledger ingestion in `Payment-Service` and outbox entitlement syncs to `Authentication-Service`.',
      },
    ],
    highlights: [
      { value: '6 Components', label: 'UI + Gateway + 4 Domain Services' },
      { value: 'Fail-Closed', label: 'Redis JWT revocation & CSRF' },
      { value: 'FinOps', label: 'Metered quotas & AI cost ledger' },
      { value: 'Admin Suite', label: 'RBAC, billing, analytics & health' },
    ],
    github: 'https://github.com/Kata-rahul15/TalentPrep-AI-Power-Career-Platform',
    additionalRepos: [{ label: 'Frontend Repo', url: 'https://github.com/Kata-rahul15/TalentPrep-Frontend' }],
    liveDemo: 'https://talent-prep-frontend.vercel.app/',
    previewImage: '/assets/projects/talentprep-overview.png',
    gallery: [
      {
        src: '/assets/projects/talentprep-overview.png',
        label: 'System Architecture',
        caption: 'End-to-end topology uniting React 19, API Gateway, Authentication, Resume-RAG, Interview, and Payment services.',
      },
      {
        src: '/assets/projects/dashboard.png',
        label: 'Candidate Dashboard',
        caption: 'Centralized candidate workspace connecting resume intelligence, job discovery, and interview readiness.',
      },
      {
        src: '/assets/projects/Admin-Platform-overview.png',
        label: 'Admin Control Plane',
        caption: 'Unified ROLE_ADMIN governance across users, subscriptions, AI spend, and microservice health.',
      },
    ],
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
  'Spring Boot': [
    'TalentPrep (Gateway, Auth, RAG, Interview, Payment)',
    'Banking System',
    'Event-Driven Auth',
    'Fake News Backend',
  ],
  'Spring MVC': ['REST controller & request validation layers across Spring Boot applications'],
  'Spring Security': ['TalentPrep Auth & Gateway', 'Event-Driven Auth System', 'Fake News Backend'],
  'Spring Data JPA': ['TalentPrep Microservices', 'Payment-Service', 'Banking System', 'Event-Driven Auth', 'Fake News Backend'],
  'Hibernate ORM': ['Entity mapping & JPA persistence across TalentPrep, Banking System, and Auth'],
  'Spring AI': ['TalentPrep Resume-RAG-Service (Career Agent & RAG)', 'TalentPrep Interview-Service'],
  'Microservices Architecture': ['TalentPrep (5 Spring Boot services)', 'Event-Driven Auth multi-module backend'],
  'RESTful APIs': ['TalentPrep (incl. Payment-Service)', 'Banking Transaction System', 'Event-Driven Auth', 'Fake News Backend'],
  'API Gateway': ['TalentPrep API Gateway (Spring Cloud Gateway WebFlux, routing, CSRF, Redis revocation)'],
  OpenFeign: ['TalentPrep Interview-Service → Resume-RAG-Service internal communication'],
  'JWT Authentication': ['TalentPrep Auth & Gateway (HttpOnly cookies)', 'Event-Driven Auth', 'Fake News Backend'],
  OAuth2: ['TalentPrep Authentication-Service & Event-Driven Auth (Google & GitHub login)'],
  JSON: ['REST API payloads, DTO serialization & builder schemas'],
  'HTTP / HTTPS': ['Stateless REST APIs, cookie security & gateway routing'],
  MySQL: ['Banking Transaction System', 'Event-Driven Auth System'],
  PostgreSQL: ['TalentPrep (Auth, Resume-RAG, Interview, Payment + Flyway)', 'Fake News Backend'],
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
  'Design Patterns (Singleton, Factory, Builder)': [
    'PaymentProviderStrategy, PaymentProviderFactory & Razorpay adapter',
    'OAuth2UserInfoFactory & layered Spring architecture',
  ],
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
    synopsis: 'Five Spring Boot services and a React 19 client uniting auth, RAG resume intelligence, job discovery, real-time AI interviews, and Razorpay billing.',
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
      {
        code: 'S04 E04',
        title: 'Payment, Quotas & AI Accounting',
        description: 'Payment-Service handling Razorpay orders/webhooks, Strategy/Factory patterns, Flyway V1–V6, FOR UPDATE quotas, and AI cost ledgers.',
        tags: ['Razorpay', 'Flyway', 'FinOps'],
        runtime: 'Port 8084',
        palette: jade,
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
  { label: 'AI & Vector RAG', title: 'Resume Intelligence', detail: 'Apache Tika • Gemini pgvector • 5-tool Career Agent', palette: amber, projectId: 'ai-resume-intelligence' },
  { label: 'Real-Time AI', title: 'AI Interviewer', detail: 'STOMP WebSockets • Async workers • Monaco coding', palette: violet, projectId: 'ai-interview-studio' },
  { label: 'Job Search + Cache', title: 'Job Discovery', detail: 'Target-role SerpApi search • Redis cache-aside', palette: ocean, projectId: 'ai-job-discovery' },
  { label: 'Billing & FinOps', title: 'Payment Service', detail: 'Razorpay • Strategy/Factory • AI cost ledger', palette: jade, projectId: 'payment-subscription-system' },
  { label: 'Identity & Security', title: 'Event-Driven Auth', detail: 'JWT HttpOnly cookies • OAuth2 • Kafka & Redis', palette: ocean, projectId: 'event-driven-auth' },
  { label: 'Concurrency Control', title: 'Banking Engine', detail: 'PESSIMISTIC_WRITE • Deadlock-safe lock ordering', palette: jade, projectId: 'banking-transaction-system' },
  { label: 'Polyglot ML + Java', title: 'Fake News Detector', detail: 'Spring Boot + FastAPI (DistilBERT & IndicBERT)', palette: crimson, projectId: 'fake-news-detection' },
  { label: 'Complete Ecosystem', title: 'TalentPrep', detail: '5 Spring Boot services + React 19 on Vercel', palette: crimson, projectId: 'talentprep-platform' },
  { label: 'Primary Language', title: 'Java 17', detail: 'Spring Boot 3/4 • Spring Security • Spring AI 2.0', palette: amber },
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
      'AI Resume Intelligence, 5-Tool RAG Career Agent & SerpApi Job Discovery',
      'Real-Time AI Interview Studio over STOMP WebSockets & Monaco Editor',
      'Payment Service — Razorpay Billing, Quotas & AI Token-Cost Ledger',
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
