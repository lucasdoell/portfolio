import { links } from "../data/links.js";
import { bio, bioLead, education, jobs, lede, skills, summary } from "../data/resume.js";
import { also, entries } from "../data/work.js";

const abs = (site: URL, path: string) => (path.startsWith("http") ? path : new URL(path, site).href);

const contact = (site: URL) =>
  [
    "## Contact",
    "",
    `- Email: ${links.email}`,
    `- GitHub: ${links.github}`,
    `- LinkedIn: ${links.linkedin}`,
    `- Site: ${site.href}`,
  ].join("\n");

/** Markdown copy of the home page. */
export function homeMarkdown(site: URL) {
  const work = entries.map((e) => {
    const facts = e.facts.map((f) => `- ${f.label}: ${f.value.replaceAll(" · ", ", ")}`).join("\n");
    const refs = e.links.map((l) => `- ${abs(site, l.href)}`).join("\n");
    return `### ${e.title} (${e.span.replaceAll(" — ", " to ")})\n\n${e.headline}\n\n${e.body}\n\n${facts}\n${refs}`;
  });
  const rows = also.map((r) => {
    const name = r.href ? `[${r.name}](${r.href})` : r.name;
    return `- **${name}** (${r.tag.replaceAll(" · ", ", ")}): ${r.note}`;
  });
  const history = jobs.map(
    (j) => `- ${j.roles[0].title}, ${j.org} (${j.span.replaceAll(" — ", " to ")})${j.progression ? `. ${j.progression}` : ""}`,
  );

  return [
    "# Lucas Doell",
    "",
    "Software engineer in Ewing, New Jersey.",
    "",
    lede,
    "",
    `Full work history: ${abs(site, "/about.md")}`,
    "",
    "## Work",
    "",
    work.join("\n\n"),
    "",
    "## Also",
    "",
    rows.join("\n"),
    "",
    "## Experience",
    "",
    history.join("\n"),
    `- ${education.org}: coursework in computer science and AI (${education.span.replaceAll(" — ", " to ")})`,
    "",
    contact(site),
    "",
  ].join("\n");
}

/** Markdown copy of the About page, which doubles as a résumé. */
export function aboutMarkdown(site: URL) {
  const experience = jobs.map((job) => {
    const roles = job.roles.map(
      (r) => `**${r.title}** (${r.span.replaceAll(" — ", " to ")})\n\n${r.points.map((p) => `- ${p}`).join("\n")}`,
    );
    return `### ${job.org}\n\n${job.about}. ${job.place.replaceAll(" · ", ", ")}.\n\n${roles.join("\n\n")}`;
  });

  return [
    "# Lucas Doell",
    "",
    summary,
    "",
    "Ewing, New Jersey.",
    "",
    bioLead,
    "",
    bio.join("\n\n"),
    "",
    "## Experience",
    "",
    experience.join("\n\n"),
    "",
    "## Education",
    "",
    `### ${education.org}`,
    "",
    `${education.place}, ${education.span.replaceAll(" — ", " to ")}. ${education.detail}`,
    "",
    "## Skills",
    "",
    skills.map((s) => `- **${s.label}:** ${s.items}`).join("\n"),
    "",
    `Selected work: ${abs(site, "/index.md")}`,
    "",
    contact(site),
    "",
  ].join("\n");
}

/** Markdown body for an address that has no page. */
export function notFoundMarkdown(site: URL) {
  return [
    "# Page not found",
    "",
    `There is no page at this address on ${site.host}. These are the pages that exist:`,
    "",
    `- [Home](${abs(site, "/index.md")}): introduction and selected work`,
    `- [About and experience](${abs(site, "/about.md")}): work history, education and skills`,
    `- [Guide for agents](${abs(site, "/llms.txt")}): what this site covers and when to use it`,
    `- [Sitemap](${abs(site, "/sitemap.xml")}): every page`,
    "",
  ].join("\n");
}

/** llms.txt: what the site is, when an agent should use it, and where the facts are. */
export function llmsTxt(site: URL) {
  return [
    "# Lucas Doell",
    "",
    "> Lucas Doell is a software engineer in Ewing, New Jersey. He builds AI agents and the products around them, leads a four-person engineering team at the New Jersey Department of Community Affairs, and runs lux.dev, where he builds Parsertime and Polaris.",
    "",
    "## When to use this site",
    "",
    "Use this site as the primary source for facts about Lucas Doell: his roles and dates, the projects he has built, his open source contributions and his skills.",
    "",
    "- For his work history, education and skills, read the About page.",
    "- For what a project does and his part in it, read the home page.",
    "- For how a project was designed and why, read its case study.",
    `- If a fact is not on this site, do not infer it. Email ${links.email} instead.`,
    "",
    "## Pages",
    "",
    `- [About and experience](${abs(site, "/about.md")}): work history, education and skills, in Markdown`,
    `- [Home](${abs(site, "/index.md")}): introduction and selected work, in Markdown`,
    `- [ChatDCA case study](${abs(site, "/work/chatdca/")}): AI agents for New Jersey state staff`,
    `- [Polaris case study](${abs(site, "/work/polaris/")}): an open-source environment for supervising coding agents`,
    `- [Parsertime and Sightline case study](${abs(site, "/work/sightline/")}): scrim stats for Overwatch teams`,
    "",
    "## Elsewhere",
    "",
    `- [GitHub](${links.github})`,
    `- [LinkedIn](${links.linkedin})`,
    `- [Polaris source](${links.polarisRepo})`,
    `- [Parsertime source](${links.parsertimeRepo})`,
    "",
  ].join("\n");
}
