import { links } from "./links";

export type Link = { label: string; href: string; accent?: boolean };
export type Fact = { label: string; value: string };
export type Figure = {
  day: { src: string; alt: string; caption: string };
  night: { src: string; alt: string; caption: string };
};

export type Entry = {
  id: string;
  title: string;
  span: string;
  headline: string;
  body: string;
  facts: Fact[];
  links: Link[];
  figure?: Figure;
};

/** Home page work entries, in the order they are numbered. Case study indexes follow this order. */
export const entries: Entry[] = [
  {
    id: "chatdca",
    title: "ChatDCA",
    span: "2025 — Now",
    headline: "AI agents for New Jersey state staff.",
    body: "I lead the four-person team behind the department's public housing services and its internal AI platform. ChatDCA gives staff one assistant that hands each request to a specialist agent for data analysis or writing. The same platform runs the team's pull-request reviewer, which has reviewed more than 1,300 pull requests.",
    facts: [
      { label: "Role", value: "Team lead" },
      { label: "Team", value: "Four engineers" },
      { label: "In production", value: "Eight agents" },
      { label: "Built on", value: "eve · AWS Bedrock" },
    ],
    links: [{ label: "Case study →", href: "/work/chatdca", accent: true }],
  },
  {
    id: "polaris",
    title: "Polaris",
    span: "Sep 2026 — Now",
    headline: "One window for every coding agent you run.",
    body: "An open-source environment for supervising coding agents across machines. It drives six agent harnesses, Claude Code and Codex among them, from a desktop app, a mobile app in beta and a small daemon on each host. A lead agent can plan a task graph and send parallel workers into isolated worktrees, and an independent inspector checks each claim. I'm the only engineer on it.",
    facts: [
      { label: "Role", value: "Sole engineer" },
      { label: "Shipped", value: "33 releases in two months" },
      { label: "Stack", value: "TypeScript · Electron · Expo · Rust" },
      { label: "License", value: "Apache-2.0" },
    ],
    links: [
      { label: "Case study →", href: "/work/polaris", accent: true },
      { label: "GitHub ↗", href: links.polarisRepo },
    ],
    figure: {
      day: {
        src: "/work/polaris/needs-you.webp",
        alt: "Polaris in light mode: an inbox of agents that need an answer, with one question open.",
        caption: "Fig. 02 — Needs you. Only the stuck agent asks for you.",
      },
      night: {
        src: "/work/polaris/new-session.webp",
        alt: "Polaris in dark mode: a new session over a pixel night sky.",
        caption: "Fig. 02 — A new session, ready for a prompt.",
      },
    },
  },
  {
    id: "sightline",
    title: "Parsertime & Sightline",
    span: "2023 — Now",
    headline: "Scrim stats for Overwatch teams.",
    body: "Parsertime turns scrim logs into stats for more than 2,300 players on 540 teams, and both numbers roughly tripled in 2026. It has processed over 40 million match events, the code is open source, and 26 customers have paid for it. Sightline is what comes next: coaching tools for esports teams, now in private beta.",
    facts: [
      { label: "Role", value: "Founder, lead engineer" },
      { label: "Users", value: "2,300+ on 540 teams" },
      { label: "Stack", value: "Next.js · Postgres · Python" },
      { label: "License", value: "MIT" },
    ],
    links: [
      { label: "Case study →", href: "/work/sightline", accent: true },
      { label: "parsertime.app ↗", href: links.parsertime },
    ],
  },
  {
    id: "upstream",
    title: "Open source",
    span: "Upstream",
    headline: "Fixes to the tools I build on.",
    body: "Two pull requests to eve, Vercel's agent framework. One stops an agent from seeing Linear threads that belong to other agents. The other keeps a failed web search on Bedrock from taking down the whole request, and Vercel's own follow-up took the same approach. In Next.js, a co-authored fix ends an endless prefetch loop in parallel routes.",
    facts: [
      { label: "Role", value: "Contributor" },
      { label: "Projects", value: "vercel/eve · vercel/next.js" },
    ],
    links: [
      { label: "eve #1452 ↗", href: links.eve1452 },
      { label: "eve #1453 ↗", href: links.eve1453 },
      { label: "next.js #98073 ↗", href: links.next98073 },
    ],
  },
];

export type AlsoRow = { name: string; note: string; tag: string; href?: string };

export const also: AlsoRow[] = [
  {
    name: "NJ HOMES Choice Tool",
    note: "A planning tool for towns working under New Jersey's affordable housing law. I added its unit cart and project planner.",
    tag: "NJ DCA · 2025",
  },
  {
    name: "DCAid",
    note: "Benefits eligibility screening with a program directory. First version deployed in under two weeks.",
    tag: "NJ DCA · 2025",
  },
  {
    name: "NJ Eviction Guide",
    note: "Plain-language tenant rights in English and Spanish, linked from court summonses.",
    tag: "NJ DCA · 2025",
  },
  {
    name: "blueseam",
    note: "Finds where two utilities plan power lines close enough to share the work. Built in one night.",
    tag: "ShellHacks 2026",
  },
  {
    name: "CaffTrack",
    note: "Snap a photo of a drink and log the caffeine. Won Best Software at Big Red Makeathon.",
    tag: "2025",
    href: "https://github.com/lucasdoell/cafftrack",
  },
  {
    name: "Interpreter",
    note: "A small programming language, built twice: once in Go, once in Rust.",
    tag: "2023",
  },
];
