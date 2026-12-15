import { links } from "./links.js";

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
    body: "I lead the four-person team that builds the department's public housing tools and its internal AI platform. Those public tools have received four national awards from NAHRO. I built ChatDCA so that staff could ask one assistant and have it hand the request to a specialist agent for data analysis or writing. I later rebuilt our pull-request reviewer on the same platform, and it has reviewed more than 1,300 pull requests.",
    facts: [
      { label: "Role", value: "Team lead" },
      { label: "Team", value: "Four engineers" },
      { label: "In production", value: "Eight agents" },
      { label: "Built on", value: "eve · AWS Bedrock" },
    ],
    links: [{ label: "Case study →", href: "/work/chatdca/", accent: true }],
  },
  {
    id: "polaris",
    title: "Polaris",
    span: "Sep 2026 — Now",
    headline: "One window for every coding agent you run.",
    body: "I was running a dozen coding agents across four machines and spending my day checking on them. I built Polaris so that I could supervise all of them from one place. It drives six agent harnesses, including Claude Code and Codex, from a desktop app, a mobile app in beta and a small daemon on each host. A lead agent can also plan a task graph and send parallel workers into isolated worktrees, with an independent inspector checking each claim. I'm the only engineer on it, and it is open source.",
    facts: [
      { label: "Role", value: "Sole engineer" },
      { label: "Shipped", value: "33 releases in two months" },
      { label: "Stack", value: "TypeScript · Electron · Expo · Rust" },
      { label: "License", value: "Apache-2.0" },
    ],
    links: [
      { label: "Case study →", href: "/work/polaris/", accent: true },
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
    body: "I started Parsertime in late 2023 as a side project for one Overwatch team. It turns scrim logs into stats, and it now has more than 2,300 users on 540 teams. Both of those numbers roughly tripled in 2026. It has processed over 40 million match events, the code is open source, and 26 customers have paid for it so far. Sightline is what I'm building next. It adds coaching tools for esports teams and is in private beta.",
    facts: [
      { label: "Role", value: "Founder, lead engineer" },
      { label: "Users", value: "2,300+ on 540 teams" },
      { label: "Stack", value: "Next.js · Postgres · Python" },
      { label: "License", value: "MIT" },
    ],
    links: [
      { label: "Case study →", href: "/work/sightline/", accent: true },
      { label: "parsertime.app ↗", href: links.parsertime },
    ],
  },
  {
    id: "upstream",
    title: "Open source",
    span: "Upstream",
    headline: "Fixes to the tools I build on.",
    body: "When something breaks in a tool I depend on, I like to find the cause and send the fix upstream. In Next.js, I traced an endless prefetch loop in parallel routes to a stale route parameter and proposed a fix. The Next.js team later merged a broader fix that includes my regression test and credits me as a co-author. In Warp, I fixed the remote server install on macOS, where the stock bash 3.2 expanded a path differently and the binary landed in the wrong directory.",
    facts: [
      { label: "Role", value: "Contributor" },
      { label: "Projects", value: "vercel/next.js · warpdotdev/warp" },
      { label: "Merged", value: "2026" },
    ],
    links: [
      { label: "next.js #101477 ↗", href: links.next101477 },
      { label: "warp #10317 ↗", href: links.warp10317 },
    ],
  },
];

export type AlsoRow = { name: string; note: string; tag: string; href?: string };

export const also: AlsoRow[] = [
  {
    name: "NJHOMES Choice",
    note: "A planning tool for towns working under New Jersey's affordable housing law. I added its unit cart and project planner. NJHOMES received NAHRO's National Award of Excellence.",
    tag: "NJ DCA · 2025",
    href: links.njhomes,
  },
  {
    name: "NJHOMES Atlas",
    note: "Helps towns build a vacant-land inventory and embed it on their own website at no cost. My team built it, and the pilot launched in September 2026.",
    tag: "NJ DCA · 2026",
  },
  {
    name: "DCAid",
    note: "Benefits eligibility screening with a program directory. I delivered the first version in under two weeks.",
    tag: "NJ DCA · 2025",
  },
  {
    name: "NJ Eviction Guide",
    note: "Plain-language tenant rights, linked from court summonses. I led the rewrite that made it bilingual. It received a NAHRO National Award of Merit.",
    tag: "NJ DCA · 2025",
    href: links.evictionGuide,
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
    note: "A small programming language that I wrote twice, once in Go and once in Rust.",
    tag: "2023",
  },
];
