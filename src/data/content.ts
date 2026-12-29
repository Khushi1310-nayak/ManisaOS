export const identity = {
  name: "Manisa Nayak",
  monogram: "MN",
  roleLine: "AI Builder • Full Stack Developer • Problem Solver",
  credentialsLine:
    "Aspiring Software Engineer | Full-Stack Developer | Project Admin (ECWoC’26) | Open Source Contributor (ECSoC’26)",
  founderNote: "Founder, ContriTrack — launching soon",
  about:
    "I'm Manisa, a passionate developer and AI enthusiast who loves turning ideas into intelligent, meaningful, and impactful digital experiences.",
  email: "khushinayak127@gmail.com",
  github: "https://github.com/Khushi1310-nayak",
  linkedin: "https://www.linkedin.com/in/manisa-nayak-185bb5378/",
  resume: "/assets/Manisa_Nayak_Resume.pdf",
  resumeUrl:
    "https://drive.google.com/file/d/1GHcZXexxM8zk5YKExiXPT-BkajVZUWAe/view?usp=drive_link",
  portrait: "/assets/portrait.png",
};

export const drives = [
  {
    title: "Curiosity",
    body: "I love exploring new technologies and understanding how things work.",
  },
  {
    title: "Impact",
    body: "Building solutions that solve real problems and create real value.",
  },
  {
    title: "Growth",
    body: "Constantly learning, evolving and becoming a better version of myself.",
  },
  {
    title: "Creativity",
    body: "I believe the best solutions blend logic with imagination.",
  },
  {
    title: "Community",
    body: "Sharing knowledge, building together, and contributing to open source.",
  },
];

export const skillGroups = [
  { label: "Frontend", items: ["Next.js", "TypeScript", "React", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Firebase"] },
  { label: "Database", items: ["Supabase", "MySQL", "PostgreSQL"] },
  { label: "Cloud", items: ["AWS"] },
  { label: "Languages", items: ["Java", "Python", "JavaScript"] },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  thesis: string;
  role: string;
  status?: string;
  live: string;
  repo: string;
  image: string;
  imageAlt: string;
  problem: string;
  built: string;
  stack: string[];
  details: string[];
  notes: string[];
  challenges?: { challenge: string; solution: string }[];
};

export const projects: Project[] = [
  {
    slug: "contritrack",
    index: "01",
    name: "ContriTrack",
    kicker: "Academic collaboration & contribution analytics",
    thesis:
      "An honest measure of who actually built the work — not just who was listed on the team.",
    role: "Founder & Full-Stack Developer",
    status: "Launching soon",
    live: "https://www.contritrack.app",
    repo: "https://github.com/Khushi1310-nayak/ContriTrack",
    image: "/assets/projects/contritrack-thumb.png",
    imageAlt: "ContriTrack — Credit where it's due thumbnail",
    problem:
      "Student group projects often suffer from uneven workload distribution and subjective grading. Conventional task managers record what was planned; they do not show who actually built it.",
    built:
      "A multi-tenant full-stack platform combining live GitHub commit telemetry, Kanban sprints, meeting logs, Jain's Fairness Index scoring, OpenRouter-powered collaboration insights, a Bearer-authenticated developer REST API, and certified contribution report exports.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Supabase PostgreSQL",
      "Prisma",
      "Firebase Auth",
      "OpenRouter",
    ],
    details: [
      "Multi-tenant workspaces with Owner, Maintainer, Contributor, and Guest roles plus rolling invite codes.",
      "Live GitHub telemetry: commit shares, lines changed, deliverable velocity, and Jain's Fairness Index.",
      "AI sprint analysis, burnout signals, and stress monitoring via OpenRouter with a monthly spend cap.",
      "Developer REST API with SHA-256 hashed ct_live_... keys, scoped permissions, and rate limiting.",
      "AES-256-CBC encrypted GDPR snapshots, certified PDF reports, Sentry monitoring, and Playwright E2E tests.",
    ],
    challenges: [
      {
        challenge: "Commit and line counts are easy to collect, but they can flatten very different kinds of work into one misleading total.",
        solution: "The contribution view brings GitHub activity together with sprint and deliverable context, then uses Jain's Fairness Index as a comparison signal. The score is framed for review and discussion, not as an automatic grade.",
      },
      {
        challenge: "A shared workspace needs useful collaboration data without making every member's data visible to every other role.",
        solution: "Workspace roles, scoped developer API keys, and rate limiting define who can access each operation. Encrypted snapshots and audit-ready reports keep sensitive workspace data within explicit product flows.",
      },
    ],
    notes: [
      "GitHub activity is evidence of visible work, not a complete measure of effort. Planning, research, reviews, and offline collaboration still need team context.",
      "Fairness scores are intended to support reflection and evaluator conversations; they should not be treated as an automatic grade or a standalone judgment of a contributor.",
      "The read-only sample workspace at contritrack.app/demo is available for exploring the product without joining a live team.",
    ],
  },
  {
    slug: "styla",
    index: "02",
    name: "STYLA",
    kicker: "Multi-agent fashion intelligence",
    thesis:
      "A wardrobe-aware styling council that turns an occasion, the weather, and your closet into ranked looks with reasoning.",
    role: "Creator & Full-Stack Developer",
    live: "https://styla-eta.vercel.app",
    repo: "https://github.com/Khushi1310-nayak/STYLA",
    image: "/assets/projects/styla-thumb.png",
    imageAlt: "STYLA — A mirror with memory thumbnail",
    problem:
      "Generic AI outfit advice ignores the details that actually matter: what is already in your wardrobe, the weather outside, the formality of the event, and your colors.",
    built:
      "Seven specialist styling agents coordinated by an orchestrator, followed by an LLM evaluation judge that ranks candidate outfits with plain-word reasoning and a confidence score. Delivered as a FastAPI service, an editorial Next.js studio, and an 8-tool MCP server.",
    stack: [
      "Python 3.11+",
      "FastAPI",
      "Next.js 15",
      "Gemini / Groq / OpenRouter",
      "SQLite / Supabase",
      "MCP",
    ],
    details: [
      "Styling council: trend, weather, color & body shape, event formality, wardrobe, outfit, and accessories agents.",
      "Provider failover from Gemini → Groq → OpenRouter with a circuit breaker and deterministic fallback.",
      "Live Open-Meteo weather, wardrobe memory, outfit history, and photo-to-wardrobe vision tagging.",
      "👍/👎 feedback loop summarized into later evaluations; golden-set evaluation harness.",
      "48 offline pytest tests, API key auth with SHA-256 hashes, and an MCP server for any MCP host.",
    ],
    challenges: [
      {
        challenge: "Running specialist agents in sequence made a styling request wait on work that could happen at the same time.",
        solution: "The orchestrator runs independent checks together, gathers their context, and sends candidate looks to the evaluation judge for ranking and plain-language reasoning.",
      },
      {
        challenge: "A request depends on external model providers, so a timeout or outage can interrupt the whole styling flow.",
        solution: "Provider failover, a circuit breaker, and deterministic fallback give the service another path when a model is degraded. API key checks and schema validation keep requests and responses inside expected boundaries.",
      },
    ],
    notes: [
      "Recommendations depend on wardrobe entries and external weather and model responses; the system cannot verify fit, fabric, or availability in person.",
      "Provider access, latency, and model behavior can vary. Failover improves resilience, but cannot guarantee that every request will complete.",
      "The MCP server exposes wardrobe and styling tools to compatible clients, so connect it only to assistants trusted with that information.",
    ],
  },
  {
    slug: "pulsemark",
    index: "03",
    name: "PulseMark",
    kicker: "Event-driven temporal change engine",
    thesis:
      "A market watchlist that measures what changed since you last looked — not just what happened since midnight.",
    role: "Creator & Full-Stack Developer",
    status: "ECWoC ’26 Project Admin",
    live: "https://pulse-mark-web.vercel.app",
    repo: "https://github.com/Khushi1310-nayak/PulseMark",
    image: "/assets/projects/pulsemark-thumb.png",
    imageAlt: "PulseMark — Smart Market Watchlist thumbnail",
    problem:
      "Standard watchlists show only daily change. A stock that jumped +3% at open and stayed flat all day looks identical to one that just broke down on 4x volume.",
    built:
      "An event-driven change engine that diffs live Yahoo Finance quotes against a saved session baseline (T₀), scores anomalies across price, volume, range breaches, and VWAP deviation, and surfaces them in an Attention Desk with plain-language rationale.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Yahoo Finance",
      "Catmull-Rom Canvas",
      "Optional Fastify / SSE",
    ],
    details: [
      "Temporal delta diffing (T₀ vs T_now) instead of arbitrary midnight-based daily change.",
      "Top Deck Attention Desk with composite anomaly scores and rationale chips.",
      "Continuous financial spline canvas with crosshair scrubbing, volume histogram, and T₀ reference line.",
      "Interactive anomaly heuristic playground with scenario presets: Institutional Squeeze, Flash Breakdown, Quiet Session.",
      "Browser-local session persistence; quotes use a warm cache with clearly marked synthetic fallbacks.",
    ],
    challenges: [
      {
        challenge: "Updating a smooth, high-resolution chart alongside incoming quotes can make the browser do repeated rendering work.",
        solution: "A custom canvas renderer draws the financial curves and schedules updates through requestAnimationFrame. This keeps chart rendering in a controlled loop instead of rebuilding a chart component for every quote.",
      },
      {
        challenge: "Market data can be delayed, cached, or unavailable, while many open watchlists can trigger duplicate requests.",
        solution: "The warm cache and optional Fastify/SSE path centralize updates and reduce duplicate polling. Clearly marked synthetic fallbacks keep the interface demonstrable when live quotes are unavailable.",
      },
    ],
    notes: [
      "Intraday baselines and anomaly signals depend on the timestamps and coverage returned by the market data source; gaps or stale quotes can affect comparisons.",
      "Simulation scenarios are provided for development and demonstration when live market data is unavailable. Simulated output should not be read as a live signal.",
      "PulseMark is a monitoring and visualization project, not financial advice or an order execution system.",
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  type: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  links?: { label: string; href: string }[];
};

export const experience: Experience[] = [
  {
    role: "Front-end AI Engineering Intern",
    org: "Flyrank AI",
    type: "Internship",
    period: "July 2026 – Sept 2026",
    location: "Remote",
    bullets: [
      "Building practical, responsive websites with AI in the loop using modern frontend frameworks like Next.js and Tailwind CSS.",
      "Developing e-commerce storefronts and client-style projects with a focus on pixel-perfect execution and mobile optimization.",
      "Documenting AI prompts, implementation decisions, and comprehensive browser QA to accelerate development cycles.",
      "Focusing on visual fidelity, responsive layouts, and robust code structure while utilizing AI coding assistants effectively.",
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "Shopify", "AI Prompting"],
  },
  {
    role: "Microsoft Azure Intern",
    org: "Microsoft Elevate Initiative (AICTE)",
    type: "Internship",
    period: "Jan 2026 – Feb 2026",
    location: "Remote",
    bullets: [
      "Completed an intensive 4-week internship on Azure cloud computing, Artificial Intelligence, and data-driven application development.",
      "Engineered an AI Music Remix & Mood Generator, integrating complex AI models to analyze and manipulate audio based on user moods.",
      "Gained deep hands-on experience with Azure cloud services, deployment workflows, and Microsoft Copilot integrations.",
    ],
    tags: ["Microsoft Azure", "AI Integration", "Cloud Deployment", "Copilot"],
    links: [
      {
        label: "Azure Internship Certificate",
        href: "/certificates/pdf/Microsoft Internship Certificate.pdf",
      },
    ],
  },
];

export const openSource = [
  {
    program: "ECSoC ’26 · Elite Coders Summer of Code",
    role: "Project Admin — SkillVerse",
    summary:
      "Maintained the SkillVerse e-learning platform as project admin, reviewing pull requests and guiding community contributors across the summer program.",
    facts: [
      { label: "Commits", value: "248" },
      { label: "Merged PRs", value: "199" },
      { label: "Contributors", value: "27" },
      { label: "Forks", value: "32" },
    ],
    link: "https://github.com/Khushi1310-nayak/SkillVerse",
    linkLabel: "View SkillVerse",
    extra: "Also contributed to other repositories during ECSoC ’26.",
  },
  {
    program: "ECWoC ’26 · Elite Coders Winter of Code",
    role: "Project Admin — PulseMark (Jan 2027)",
    summary:
      "Shortlisted as Project Admin for the upcoming winter program with my own open-source project, PulseMark.",
    facts: null,
    link: "https://github.com/Khushi1310-nayak/PulseMark",
    linkLabel: "View PulseMark",
    extra: null,
  },
];

export type Certification = {
  issuer: string;
  title: string;
  date?: string;
  href: string;
  kind: "pdf" | "image" | "external";
};

export const certifications: Certification[] = [
  {
    issuer: "HackerRank",
    title: "Software Engineer Intern",
    date: "May 2026",
    href: "https://drive.google.com/file/d/1MwlKmYITJoDnfepy1YyomzJyeB4acl2H/view?usp=sharing",
    kind: "external",
  },
  {
    issuer: "Kaggle × Google",
    title: "AI Agents Intensive Course",
    date: "Dec 2025",
    href: "https://drive.google.com/file/d/13SZqfopzlvCw3LFuCazwNiV2xXEh7oR2/view?usp=sharing",
    kind: "external",
  },
  {
    issuer: "McKinsey.org",
    title: "McKinsey Forward Program",
    date: "June 23, 2026",
    href: "https://drive.google.com/file/d/1CiG8jhRhxC5OrUbi5Rf2LHD_1K9u4w75/view?usp=sharing",
    kind: "external",
  },
  {
    issuer: "Microsoft",
    title: "Microsoft Certified: SQL AI Developer Associate",
    date: "August 23, 2026",
    href: "https://drive.google.com/file/d/1gSk7JvsACxDKgC9vKGPo6-30RjtlQIC7/view?usp=sharing",
    kind: "external",
  },
  {
    issuer: "Oracle",
    title: "Agentic AI Certified Foundations Associate",
    date: "July 2026",
    href: "https://drive.google.com/file/d/166Kya-aviPP2de0q-MTpFmVCz-ZvL79B/view?usp=sharing",
    kind: "external",
  },
  {
    issuer: "Google for Startups",
    title: "Startup School: Prompt to Prototype",
    date: "Dec 2025",
    href: "https://drive.google.com/file/d/1lEAp1ZxmLWYnYEENDoAwN0K_rJs36hzn/view?usp=sharing",
    kind: "external",
  },
];

export const emailjs = {
  serviceId: "service_zx3woab",
  templateId: "template_99b8pxu",
  publicKey: "F2QOgnDZ3MLTP5-7N",
};
