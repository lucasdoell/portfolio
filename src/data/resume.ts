export type Role = { title: string; span: string; points: string[] };
/** `progression` says how the role changed, for jobs where the title and the dates would otherwise mislead. */
export type Job = { org: string; about: string; place: string; span: string; progression?: string; roles: Role[] };

export const summary = "I'm a software engineer who builds AI agents and the products around them.";

/** Home page introduction. */
export const lede =
  "Lately, most of my work has been building AI agents and the products around them. I lead a four-person engineering team in New Jersey state government. I also run lux.dev, where I build Parsertime and Polaris.";

/** About page introduction: a lead sentence, then paragraphs. */
export const bioLead =
  "I joined the New Jersey Department of Community Affairs as a frontend intern in June 2025. The following January, I became the lead of a four-person engineering team.";
export const bio = [
  "Most of my work since then has involved building applications for New Jersey residents and developing AI agents for use within the department. The housing tools my team builds are used by tens of thousands of residents, and they have received four national awards from the National Association of Housing and Redevelopment Officials. I also built ChatDCA, the department's internal AI platform, on Vercel's eve framework.",
  "Outside of that, I run lux.dev. I started Parsertime there in late 2023 as a side project for one Overwatch team, and it now has more than 2,300 users on 540 teams. More recently I have been building Polaris, an open-source environment for supervising coding agents. I was running a dozen agents across four machines and spending my day checking on them, and Polaris is what I wanted instead.",
  "Most of my work is in TypeScript, and I use Python, Go and Rust where they fit better. I do my own interface work as well. When a tool I depend on breaks, I would rather send the fix upstream than keep a private patch.",
];

export const jobs: Job[] = [
  {
    org: "New Jersey Department of Community Affairs",
    about: "State government",
    place: "Trenton, NJ · Hybrid",
    span: "2025 — Now",
    progression: "Lead since January 2026. Joined as a frontend intern in June 2025.",
    roles: [
      {
        title: "Software Engineering Team Lead",
        span: "Jan 2026 — Now",
        points: [
          "Lead a four-person engineering team that merged 2,400+ pull requests across 41 projects in 2026, shipping public housing services used by tens of thousands of New Jersey residents at 99.94% average uptime over 90 days.",
          "Built ChatDCA, the department's staff-facing AI platform: a router agent hands each request to specialist data-analysis and writing agents, on Vercel's eve framework and AWS Bedrock.",
          "Deployed a fleet of eight agents on eve, including the team's pull-request reviewer, which has reviewed 1,348 pull requests.",
          "Launched the NJHOMES Atlas pilot for municipalities in September 2026 and demonstrated it at the Governor's Conference on Housing and Economic Development. The team's tools have received four national NAHRO awards, including the National Award of Excellence for NJHOMES.",
        ],
      },
      {
        title: "Full-Stack Software Engineer",
        span: "Sep — Dec 2025",
        points: [
          "Built and deployed the first version of DCAid, a benefits eligibility platform on Next.js and AWS, in under two weeks.",
          "Shipped a housing project planner for NJHOMES Choice within a week of the request.",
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
    place: "Remote",
    span: "2023 — Now",
    roles: [
      {
        title: "Founder, Lead Engineer",
        span: "Nov 2023 — Now",
        points: [
          "Launched Parsertime, an open-source Overwatch analytics platform with 2,300+ users on 540 teams, processing over 40 million match events from 15,900+ maps. 26 paying customers to date. Almost all of the code is my own, with some past help from intern contributors.",
          "Building Polaris, an open-source environment for supervising coding agents across machines. Sole engineer on its daemon, desktop and mobile apps, SDK and relay, with 33 releases in under two months.",
        ],
      },
    ],
  },
  {
    org: "NTMR Esports",
    about: "Web apps for esports",
    place: "Remote",
    span: "2025",
    roles: [
      {
        title: "Senior Full-Stack Software Engineer",
        span: "Feb — Aug 2025",
        points: [
          "Built accessible web applications in React and TypeScript, helped determine the frontend architecture and mentored mid-level engineers.",
        ],
      },
    ],
  },
  {
    org: "Appstle",
    about: "Ecommerce SaaS",
    place: "Remote",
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
  { label: "Open source", items: "Next.js, Warp, preswald" },
];
