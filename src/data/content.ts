export const identity = {
  name: "Manisa Nayak",
  monogram: "M",
  roleLine: "AI Builder • Full Stack Developer • Problem Solver",
  heroStatement: "Building products. Engineering solutions. Exploring AI.",
  founderNote: "Founder of ContriTrack · Open-source Project Admin",
  aboutLead: "I build products, apply AI, and help teams ship.",
  email: "khushinayak127@gmail.com",
  github: "https://github.com/Khushi1310-nayak",
  linkedin: "https://www.linkedin.com/in/manisa-nayak-185bb5378/",
  resume:
    "https://drive.google.com/file/d/1_JkLc8eKLlHoRjEFT-WGsPMXlQ97QvOy/view?usp=drive_link",
  resumeUrl:
    "https://drive.google.com/file/d/1_JkLc8eKLlHoRjEFT-WGsPMXlQ97QvOy/view?usp=drive_link",
  portrait: "/assets/portrait.png",
};

export const aboutPoints = [
  {
    title: "Three products",
    body: "I build for very different needs: ContriTrack makes team contributions easier to understand, STYLA brings a person’s wardrobe into outfit discovery, and PulseMark monitors market movement by session. Moving between them pushes me to start with the problem and shape the product around it.",
  },
  {
    title: "AI in practice",
    body: "I use AI where it can make the experience more useful. STYLA coordinates multiple agents to turn wardrobe context into styling ideas, while ContriTrack uses AI to help surface sprint insights. In both, model output has to work alongside product rules and the rest of the application.",
  },
  {
    title: "Open-source leadership",
    body: "At SkillVerse, I maintain a large learning platform and review contributor pull requests. I check changes against the issue scope and follow technical decisions through the UI, service behavior, and Firestore rules. As an ECSoC project admin, I help contributors move from a first contribution to a well-reviewed merge.",
  },
  {
    title: "End-to-end ownership",
    body: "My work starts with clarifying the user problem and deciding where the system boundaries should sit. I carry that through implementation, data and service integrations, and the failure cases that affect reliability. I stay close to the product until its core flows are ready to launch.",
  },
];

export const skillGroups = [
  { label: "Frontend", items: ["Next.js", "TypeScript", "React", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Firebase"] },
  { label: "Database", items: ["Supabase", "MySQL", "PostgreSQL"] },
  { label: "AI Engineering", items: ["MCP", "Agent Orchestration", "Prompt Engineering"] },
  { label: "Cloud & Tools", items: ["AWS", "GitHub", "Vercel"] },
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
  architecture: { label: string; detail: string }[];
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
    status: "Public Launch Pending",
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
    architecture: [
      {
        label: "Product and access",
        detail: "The Next.js 16 app, server actions, and API routes run on Vercel. Firebase Auth, Admin SDK session verification, and the app-managed 2FA gate protect workspace access.",
      },
      {
        label: "Workspace data",
        detail: "Prisma reads and writes the main workspace data in Supabase PostgreSQL, with Firestore used as a cache for selected data.",
      },
      {
        label: "GitHub telemetry",
        detail: "Octokit sync and signed GitHub webhooks bring repository, collaborator, commit, pull request, and issue activity into the application before analytics are recalculated.",
      },
      {
        label: "Insights and outputs",
        detail: "OpenRouter supports sprint and workload insights; the dashboard, PDF/CSV reports, scoped developer API, Razorpay plan flow, and SMTP/Web Push notifications handle product outputs and operations.",
      },
    ],
    challenges: [
      {
        challenge: "GitHub telemetry depends on several API calls, and a failed commit-detail request can leave contribution data incomplete.",
        solution: "The sync uses exponential backoff, fetches commit details in small parallel batches, and keeps previously stored additions and deletions when a refresh fails. Signed push webhooks schedule the heavier sync after returning a response to GitHub.",
      },
      {
        challenge: "A fairness score can be mistaken for a complete measure of effort or code quality.",
        solution: "Jain's Fairness Index is calculated from commit distribution. The product keeps line changes, active days, pull request activity, and the score visible as separate signals so the index is not presented as a complete evaluation.",
      },
    ],
    notes: [
      "Analytics use a bounded recent commit history. Git activity cannot capture planning, research, discussion, or other work that never appears in GitHub.",
      "The fairness index measures equality of commit counts, not the difficulty or quality of each contribution. The review-quality value is a proxy based on pull request volume and lines changed, not direct review-quality telemetry.",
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
    architecture: [
      {
        label: "Three entry points",
        detail: "The Next.js studio and HTTP clients use the FastAPI backend with X-API-Key authentication. MCP hosts connect through the stdio MCP server, which calls the same orchestrator.",
      },
      {
        label: "Sequential agent flow",
        detail: "The orchestrator assembles wardrobe, trend, weather, color, and event context, creates outfit candidates, adds accessories, then evaluates and ranks the completed looks.",
      },
      {
        label: "Models and external context",
        detail: "The LLM client routes among Gemini, Groq, and OpenRouter with fallback and a circuit breaker. Open-Meteo supplies weather context; vision tagging uses Gemini multimodal input.",
      },
      {
        label: "Memory and storage",
        detail: "SQLite is the default store, Supabase PostgreSQL is optional, and wardrobe uploads use local media storage. Outfit history and feedback feed later recommendations.",
      },
    ],
    challenges: [
      {
        challenge: "Each styling decision depends on context from several specialists, and missing that context can make the final outfit or explanation feel ungrounded.",
        solution: "The orchestrator passes wardrobe and profile context through a defined sequence of trend, weather, color, event, outfit, accessory, and evaluation stages. The evaluator receives the completed candidates plus weather and trend context before ranking them and explaining the result.",
      },
      {
        challenge: "A request depends on external model providers, so a timeout or outage can interrupt the whole styling flow.",
        solution: "Provider failover, a circuit breaker, and deterministic fallback give the service another path when a model is degraded. API key checks and schema validation keep requests and responses inside expected boundaries.",
      },
    ],
    notes: [
      "Recommendations depend on wardrobe entries and external weather and model responses; the system cannot verify fit, fabric, or availability in person.",
      "Agent stages run in sequence, so total response time depends on each step as well as external provider latency. Failover and deterministic fallbacks improve resilience but cannot guarantee every request will complete.",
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
      "An event-driven market watchlist that compares delay-gated quotes with a saved session baseline (T₀), scores anomalies across price, volume, range breaches, and VWAP deviation, and surfaces them in an Attention Desk with plain-language rationale.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Equibles / Yahoo Finance fallback",
      "Catmull-Rom SVG Chart",
      "Optional Fastify / SSE",
    ],
    details: [
      "Temporal delta diffing (T₀ vs T_now) instead of arbitrary midnight-based daily change.",
      "Top Deck Attention Desk with composite anomaly scores and rationale chips.",
      "Continuous SVG spline chart with crosshair scrubbing, volume histogram, and T₀ reference line.",
      "Interactive anomaly heuristic playground with scenario presets: Institutional Squeeze, Flash Breakdown, Quiet Session.",
      "Browser-local session persistence; quotes use a warm cache with clearly marked synthetic fallbacks.",
    ],
    architecture: [
      {
        label: "Default web path",
        detail: "The Next.js browser app polls its same-origin API routes about every three seconds while visible. The shared evaluator compares returned market data with the browser's saved T₀ baseline.",
      },
      {
        label: "Market data",
        detail: "Next.js API routes request Equibles quotes and bars behind a 15-minute asOf delay gate, then use Yahoo Finance as the fallback provider.",
      },
      {
        label: "Failure handling",
        detail: "Per-process caches can serve stale quotes when providers fail; if no usable cache or history exists, the app marks generated synthetic data as a fallback.",
      },
      {
        label: "Optional service mode",
        detail: "A separate Fastify REST/SSE service supports external API mode. Redis and Prisma are optional there; they are not dependencies of the default Vercel web path.",
      },
    ],
    challenges: [
      {
        challenge: "The chart needs to show intraday price movement, volume, and the saved session baseline together while remaining interactive during quote updates.",
        solution: "The chart builds a smoothed Catmull-Rom price path as SVG, layers volume bars and the session baseline on the same plot, and maps pointer movement to the nearest candle for crosshair and quote details.",
      },
      {
        challenge: "Market data may be delayed, stale, or unavailable, so the interface needs to distinguish provider failure from a fresh quote.",
        solution: "Equibles is the primary feed with a 15-minute asOf delay gate, Yahoo Finance is the fallback, and the adapters can return stale cached quotes or clearly marked synthetic data if providers fail. The default web app polls; SSE is an optional external API mode.",
      },
    ],
    notes: [
      "Equibles quotes are held until their asOf time is at least 15 minutes old; PulseMark is not connected directly to an NSE/BSE exchange feed. Yahoo Finance is the fallback, and cached or synthetic data may be shown with feed status.",
      "Session snapshots and watchlists are stored in the current browser's local storage and do not sync across devices. Simulation data is for testing and demonstration only.",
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

type LeadershipCaseStudy = {
  repository: string;
  responsibilities: string[];
  reviewApproach: string;
  reviewedWork: { title: string; href: string }[];
  technicalDecision: {
    title: string;
    detail: string;
    href: string;
  };
  learning: string;
  constraint: string;
};

type OpenSourceItem = {
  program: string;
  role: string;
  summary: string;
  facts: { label: string; value: string }[] | null;
  link: string;
  linkLabel: string;
  extra: string | null;
  caseStudy?: LeadershipCaseStudy;
};

export const openSource: OpenSourceItem[] = [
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
    caseStudy: {
      repository:
        "SkillVerse is a React learning platform for programming, data structures and algorithms, and design. It brings together a course library, an in-browser coding playground, algorithm visualizers, pair programming, and interview preparation, with Firebase services behind account and community features.",
      responsibilities: [
        "Maintained the repository during ECSoC and helped contributors move focused changes from assigned issues through review and merge.",
        "Reviewed contributor pull requests and approved work after checking the behavior, affected service and permission paths, and project build expectations.",
        "Personally worked on pair programming, community code review access, authentication fallbacks, documentation, and production bundle splitting.",
      ],
      reviewApproach:
        "I used the contribution rules to check issue ownership and PR scope, then traced the change through its UI, service calls, and Firestore rules. I checked the stated verification and CI/build outcome before approval, especially when a change crossed client identity and database permissions.",
      reviewedWork: [
        {
          title: "Interactive algorithm visualizer · PR #379",
          href: "https://github.com/Khushi1310-nayak/SkillVerse/pull/379",
        },
        {
          title: "Weak-topic course recommendations · PR #380",
          href: "https://github.com/Khushi1310-nayak/SkillVerse/pull/380",
        },
      ],
      technicalDecision: {
        title: "Pair-session creation and Firestore permissions · PR #375",
        detail:
          "Pair sessions needed to open from shared links, but creation also made a second updateDoc write to store the generated ID, which Firestore rules rejected. I removed that extra write and returned the ID from addDoc directly; session creation stayed authenticated while reads supported link-based joining.",
        href: "https://github.com/Khushi1310-nayak/SkillVerse/pull/375",
      },
      learning:
        "Maintaining a shared codebase taught me to review the complete path, not just the component: identity, Firestore rules, and follow-up writes can make a feature fail after the UI appears correct. Clear issue scope and specific review feedback also help contributors deliver changes that fit the existing architecture.",
      constraint:
        "Pair-session documents are readable by anyone who knows the session ID to support link-based joining; creation remains authenticated. That is a v1 access tradeoff, and the shared-link model needs careful permission review as the feature grows.",
    },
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
