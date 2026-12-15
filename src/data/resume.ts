export type Role = { title: string; span: string; points: string[] };
export type Job = { org: string; about: string; span: string; roles: Role[] };

export const summary = "I'm a software engineer who builds AI agents and the products around them.";

export const jobs: Job[] = [
  {
    org: "New Jersey Department of Community Affairs",
    about: "State government",
    span: "2025 — Now",
    roles: [
      {
        title: "Software Engineering Team Lead",
        span: "Jan 2026 — Now",
        points: [
          "Lead a four-person engineering team that merged 2,419 pull requests across 41 projects in 2026, shipping public housing services used by tens of thousands of New Jersey residents at 99.94% average uptime over 90 days.",
          "Built ChatDCA, the department's staff-facing AI platform: a router agent hands each request to specialist data-analysis and writing agents, on Vercel's eve framework and AWS Bedrock.",
          "Deployed a fleet of eight agents on eve, including the team's pull-request reviewer, which has reviewed 1,348 pull requests.",
        ],
      },
      {
        title: "Full-Stack Software Engineer",
        span: "Sep — Dec 2025",
        points: [
          "Delivered the first version of DCAid, a benefits eligibility platform built on Next.js and AWS, from nothing to deployed in under two weeks.",
          "Shipped a housing project planner for the NJ HOMES Choice Tool within a week of the request.",
        ],
      },
      {
        title: "Frontend Web Development Intern",
        span: "Jun — Aug 2025",
        points: [
          "Built public-facing web applications in TypeScript, React and Next.js under state accessibility guidelines, and led internationalization of the NJ Eviction Guide.",
        ],
      },
    ],
  },
  {
    org: "lux.dev",
    about: "Esports analytics software",
    span: "2023 — Now",
    roles: [
      {
        title: "Founder, Lead Engineer",
        span: "Nov 2023 — Now",
        points: [
          "Launched Parsertime, an open-source Overwatch analytics platform with 2,300+ users on 540 teams, processing over 40 million match events from 15,900+ maps. 26 paying customers to date, and a team of intern contributors.",
          "Building Polaris, an open-source environment for supervising coding agents across machines. Sole engineer on its daemon, desktop and mobile apps, SDK and relay, with 33 releases in under two months.",
        ],
      },
    ],
  },
  {
    org: "NTMR Esports",
    about: "Web apps for esports",
    span: "2025",
    roles: [
      {
        title: "Senior Full-Stack Software Engineer",
        span: "Feb — Aug 2025",
        points: [
          "Architected accessible React and TypeScript frontends, drove core architecture decisions, and mentored mid-level engineers against investor milestones.",
        ],
      },
    ],
  },
  {
    org: "Appstle",
    about: "Ecommerce SaaS",
    span: "2023",
    roles: [
      {
        title: "Full-Stack Software Engineer",
        span: "Feb — Dec 2023",
        points: [
          "Built commerce features for 30,000+ Shopify merchants and redesigned analytics, which reduced customer service requests.",
        ],
      },
    ],
  },
];

export const education = {
  org: "Cornell University",
  place: "Ithaca, NY",
  span: "2021 — 2025",
  detail: "Coursework toward a Bachelor of Arts in Computer Science, with a minor in Artificial Intelligence.",
};

export const skills: { label: string; items: string }[] = [
  { label: "Languages", items: "TypeScript, JavaScript, Python, Go, Rust, Java, OCaml, HTML and CSS" },
  { label: "AI and agents", items: "eve, Vercel AI SDK, MCP, Amazon Bedrock and AgentCore, OpenAI API, RAG, OpenTelemetry" },
  { label: "Web and backend", items: "React, Next.js, Hono, Astro, Svelte, Express, tRPC, shadcn/ui" },
  { label: "Databases", items: "PostgreSQL, MySQL, SQLite, DynamoDB, Prisma, PlanetScale" },
  { label: "Infrastructure", items: "AWS (Lambda, ECS Fargate, RDS), Azure, Docker, SST, Vercel, Cloudflare" },
  { label: "Tools", items: "Turborepo, Figma, Claude Code, Linear, Effect" },
  { label: "Open source", items: "Next.js, Vercel eve, Warp, preswald" },
];
